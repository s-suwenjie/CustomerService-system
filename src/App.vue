<template>
  <div id="app">
    <router-view />
    <theme-picker />
  </div>
</template>

<script>
import ThemePicker from "@/components/ThemePicker";
import { getIpAndPort } from '@/api/login'
import Cookies from "js-cookie";

export default {
  name: "App",
  components: { ThemePicker },
  data(){
    return{
      websocketInfo:{},
      wsUrl:'',
      itemObject:{},
      params:{},
      // socket参数
      socket: null,
      timeout: 30 * 1000, // 45秒一次心跳
      timeoutObj: null, // 心跳心跳倒计时
      serverTimeoutObj: null, // 心跳倒计时
      timeoutnum: null, // 断开 重连倒计时
      lockReconnect: false, // 防止
      websocket: null
    }
  },
    metaInfo() {
        return {
            title: this.$store.state.settings.dynamicTitle && this.$store.state.settings.title,
            titleTemplate: title => {
                return title ? `${title} - ${process.env.VUE_APP_TITLE}` : process.env.VUE_APP_TITLE
            }
        }
    },
  mounted() {
    console.log(process)
    // 添加socket通知监听
    window.addEventListener('onmessageWS', this.getSocketData)
    getIpAndPort({}).then(res => {
      this.websocketInfo = res.data
      this.initWebSocket()
    })
  },
  methods:{
    initWebSocket(supplierId) {
      // WebSocket与普通的请求所用协议有所不同，ws等同于http，wss等同于https
      // let wsUrl = `wss://192.168.1.33/rest/supplier-api/wss/websocket/${userId}`;
      let wsUrl = this.websocketInfo.url
      this.websocket = new WebSocket(wsUrl);
      this.websocket.onopen = this.websocketonopen;
      this.websocket.onerror = this.websocketonerror;
      this.websocket.onmessage = this.setOnmessageMessage;
      this.websocket.onclose = this.websocketclose;
      // 监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
      // window.onbeforeunload = that.onbeforeunload
    },
    start() {
      console.log('start');
      //清除延时器
      this.timeoutObj && clearTimeout(this.timeoutObj);
      this.serverTimeoutObj && clearTimeout(this.serverTimeoutObj);
      let params = {
        type:'1',
        accountId:this.websocketInfo.accountId,
        id:Cookies.get("userId")
      }
      this.timeoutObj = setTimeout(() => {
        console.log(this.websocket, this.websocket.readyState)
        if (this.websocket && this.websocket.readyState == 1) {
          this.websocket.send(JSON.stringify(params)); //发送消息，服务端返回信息，即表示连接良好，可以在socket的onmessage事件重置心跳机制函数
        } else {
          this.reconnect();
        }

        //定义一个延时器等待服务器响应，若超时，则关闭连接，重新请求server建立socket连接
        this.serverTimeoutObj = setTimeout(() => {
          this.websocket.close();
        }, this.timeout)
      }, this.timeout)
    },
    reset() { // 重置心跳
      // 清除时间
      clearTimeout(this.timeoutObj);
      clearTimeout(this.serverTimeoutObj);
      // 重启心跳
      this.start();
    },
    // 重新连接
    reconnect() {
      if (this.lockReconnect) return
      this.lockReconnect = true;
      //没连接上会一直重连，设置延迟避免请求过多
      this.timeoutnum && clearTimeout(this.timeoutnum);
      this.timeoutnum = setTimeout(() => {
        this.initWebSocket();
        this.lockReconnect = false;
      }, 5000)
    },
    async setOnmessageMessage(event) {
      console.log(event.data, '获得消息');
      this.reset();
      // 自定义全局监听事件
      window.dispatchEvent(new CustomEvent('onmessageWS', {
        detail: {
          data: event.data
        }
      }))
      // //发现消息进入    开始处理前端触发逻辑
      // if (event.data === 'success' || event.data === 'heartBath') return
    },
    websocketonopen() {
      //开启心跳
      this.start();
      console.log("WebSocket连接成功!!!" + new Date() + "----" + this.websocket.readyState);

      this.params = {
        type:'0',
        accountId:this.websocketInfo.accountId,
        id:Cookies.get("userId")
      }
      this.websocket.send(JSON.stringify(this.params));
    },
    websocketonerror(e) {
      console.log("WebSocket连接发生错误" + e);
    },
    websocketclose(e) {
      this.websocket.close();
      clearTimeout(this.timeoutObj);
      clearTimeout(this.serverTimeoutObj);
      console.log("WebSocket连接关闭");
      // this.reconnect()

    },
    websocketsend(messsage) {
      this.websocket.send(messsage)
    },
    closeWebSocket() { // 关闭websocket
      this.websocket.close()
    },
  }
};
</script>
<style scoped>
#app .theme-picker {
  display: none;
}
</style>
