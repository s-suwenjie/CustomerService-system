<template>
  <div class="home">
    <div class="main">
      <div class="infinite-list" v-infinite-scroll="childAdminLoad" style="overflow:auto;background-color: #F6F8FF;" v-if="dataType==0">
        <div class="subAdministrator">
          子管理员列表({{childAdminTotal}})
        </div>
        <div v-for="(item,index) in childAdminList" class="subAdministratorItem" @click="getKeFuList(index,item)" :style="{
          'background':subAdministratorIndex==index&&subAdministratorIndex!==''?'#0F2352 !important':'#F6F8FF',
          'color':subAdministratorIndex==index&&subAdministratorIndex!==''?'#fff !important':'#1D2129'
          }">
          <div>{{item.nickName}}</div>
          <img src="../assets/images/rightArrow.png" width="22" height="22" alt="">
        </div>
        <el-empty :image-size="100" v-if="childAdminTotal==0"></el-empty>
      </div>
      <div class="infinite-list" v-infinite-scroll="keFuLoad" style="overflow:auto;background-color: #F6F8FF;" v-if="subAdministratorIndex!==''&&dataType!=2">
        <div class="customerService">
          客服列表({{keFuTotal}})
        </div>
        <div v-for="(item,index) in keFuList" class="customerServiceItem" @click="getCustomerServiceList(index,item)" :style="{
          'background':customerServiceIndex==index&&customerServiceIndex!==''?'#0F2352 !important':'#F6F8FF',
          'color':customerServiceIndex==index&&customerServiceIndex!==''?'#fff !important':'#1D2129'
          }">
          <div>{{item.nickName}}</div>
          <img src="../assets/images/rightArrow.png" width="22" height="22" alt="">
        </div>
        <el-empty :image-size="100" v-if="keFuTotal==0"></el-empty>
      </div>
      <div class="mainLeft" v-if="customerServiceIndex!==''">
        <el-collapse v-model="activeNames" @change="handleChange">
          <el-collapse-item :title="'我的会话（'+customerServiceTotal+'）'" name="1">
            <div style="margin:16px 10px; 26px 0;">
              <el-input placeholder="请输入id搜索" suffix-icon="el-icon-search" v-model="searchInput" @input="searchInputEven">
              </el-input>
            </div>
            <div  class="infinite-list" style="width: 100%;overflow-y: scroll;" v-infinite-scroll="customerServiceLoad">
              <div class="mainLeftItem" v-for="(item,index) in customerServiceList" @click="getChatconconRecordList(index,item)"
                   :style="{'background':selectIndex==index?'#DFF0FF !important':'#fff'}">
                <div class="mainLeftItemBox">
                  <span style="color: #1D2129;font-size: 20px;">{{item.nickName}}</span>
                  <span style="color: #86909C;font-size: 14px;">{{item.createTime}}</span>
                </div>
                <div class="mainLeftItemBox">
                  <div class="mainLeftItemBox2" style="color: #1E62E8;font-size: 18px;width: 100%;padding-right: 8px;overflow: hidden;font-family: PingFang SC-Regular, PingFang SC;" v-if="item.contextType==0">{{item.context}}</div>
                  <div style="color: #1E62E8;font-size: 18px;" v-if="item.contextType==1">[图片]</div>
                  <el-badge v-if="selectIndex!=index" :value="item.readyCount==0?'':item.readyCount" class="item"></el-badge>
                </div>
              </div>
              <el-empty :image-size="100" v-if="customerServiceTotal==0"></el-empty>
            </div>

          </el-collapse-item>
        </el-collapse>
      </div>
      <div class="mainRight">
        <div class="mainRightCenter" v-show="selectIndex!==''">
          <div class="centerLeft">
            <div class="chatTopTitle">
              <span style="color: #1D2129;font-size: 20px;">{{chatName}}</span>
              <div style="display: flex;justify-content: space-between;align-items: center;cursor: pointer;" @click="selectIndex=''">
                <img width="16" src="../assets/images/close.png" alt="">
                <span style="color: #86909C;font-size: 20px;margin-left: 6px;">结束服务</span>
              </div>
            </div>
            <div class="chatCenter">
              <div class="chatMain" id="chat"  @scroll="showScroll()">
                <div class="chatItem" v-for="(item,index) in recordList" :key="index">
                  <div  v-if="item.position==1" style="margin: 15px 50px 15px 0;color: #86909C;text-align: right;">
                    {{item.createTime}}
                  </div>
                  <div  v-else style="margin: 15px 0 15px 50px;color: #86909C;text-align: left;">
                    {{item.createTime}}
                  </div>
                  <div v-if="item.position==1"
                       style="display: flex;justify-content: right;min-height: 50px;">
<!--                    <div>-->
<!--                      撤回了一条消息-->
<!--                    </div>-->
                    <el-tooltip placement="top">
                      <div slot="content" style="cursor: pointer;" @click="chehui(item,index)">撤回</div>
                      <div v-if="item.type==0" style="padding:10px;height: auto; max-width: 70%;display: flex;align-items: center;
                  background: #F2F3F5;color: #4E5969;border-radius: 8px;box-sizing: border-box;margin-right: 10px;">
                        {{item.context}}
                      </div>
                    </el-tooltip>
                    <el-tooltip placement="top">
                      <div slot="content" style="cursor: pointer;" @click="chehui(item,index)">撤回</div>
                      <el-image style="margin-right: 15px;" v-if="item.type==1" :src="convertObjects(item.context,0)"
                                :preview-src-list="[convertObjects(item.context,1)]" @click="handleClickItem">
                      </el-image>
                    </el-tooltip>

                    <img :src="item.other.avr" width="37" height="37" style="border-radius: 50%;" alt="">
                  </div>
                  <div v-else style="display: flex;justify-content: left;min-height: 50px;">
                    <img :src="item.other.avr" width="37" height="37" style="border-radius: 50%;" alt="">
                    <div v-if="item.type==0" style="padding: 10px;max-width: 70%;display: flex;align-items: center;background: #DFF0FF;border-radius: 8px;box-sizing: border-box;margin-left: 10px;">
                      {{item.context}}
                    </div>
                    <div v-if="item.type==1"
                         style="padding: 10px;max-width: 70%;display: flex;align-items: center;cursor: pointer;">
                      <el-image :src="convertObjects(item.context,0)" :preview-src-list="[convertObjects(item.context,1)]"
                                @click="handleClickItem">
                      </el-image>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="chatButtom">
              <div class="imgBox">
                <img @click="toggleEmojiView" src="../assets/images/expression.png" width="24" height="24">
                <!--                  action="http://l6imcl.top:8010/pcApi/file/oss/upload"-->
                <!--                action="http://rantengkej.com:8010/file/oss/upload"-->
                <el-upload
                  class="upload-demo"
                  action="http://l6imcl.top:8199/pcApi/file/oss/upload"
                  :show-file-list="false"
                  :data="paramsUpload"
                  :before-upload="beforeUpdate"
                  :on-preview="handlePreview"
                  :on-remove="handleRemove"
                  :on-success="uploadSuccess"
                  :before-remove="beforeRemove"
                  :multiple="false"
                  name="multipartFiles"
                  :headers="headersUpload"
                  :limit="1"
                  :on-exceed="handleExceed"
                  :file-list="fileList">
                  <img src="../assets/images/picture.png" style="margin-top: 2px;" width="24" height="24">
                </el-upload>
              </div>
              <div style="position: absolute;z-index: 99;top: -430px;">
                <VEmojiPicker
                  v-show="showEmojiDialog"
                  labelSearch="Search"
                  lang="pt-BR"
                  @select="onSelectEmoji"
                />
              </div>

              <el-input
                ref="textarea"
                type="textarea"
                resize="none"
                class="elTextarea"
                placeholder="请输入内容"
                v-model="textValue"
                rows="10"
                @keydown.native="handlePushKeyword"
                show-word-limit
              >
              </el-input>
              <el-button style="position: absolute;bottom:55px;right: 55px;" @click="transmitByRadio()"
                type="primary">发送</el-button>
            </div>
          </div>
          <div class="centerRight">
            <h3 style="margin: 5px 0 0 0px;font-size: 24px;font-weight: 500;">用户信息</h3>
            <p class="infoTitle">昵称：{{chatName}}</p>
            <p class="infoTitle">ID：{{strId}}</p>

<!--            <p class="infoTitle">邮箱：fkzhui56@gmail.com</p>-->
<!--            <p class="infoTitle">会员状态：会员 2023-09-14到期</p>-->
<!--            <p class="infoTitle">真人认证：已认证</p>-->
<!--            <p class="infoTitle">绑定手机号：9876543210</p>-->
<!--            <p class="infoTitle">性别：男</p>-->
<!--            <p class="infoTitle">年龄：34</p>-->
<!--            <p class="infoTitle">生日：1989-08-13</p>-->
<!--            <p class="infoTitle">职业：新闻媒体运营</p>-->
<!--            <p class="infoTitle">喜歡攝影拍照，熱愛生活，樂天派一枚~</p>-->
          </div>
        </div>
      </div>
    </div>
<!--    <VEmojiPicker-->
<!--      id="emoji"-->
<!--      ref="emojiPicker"-->
<!--      v-if="showEmojiDialog"-->
<!--      labelSearch="Search"-->
<!--      lang="pt-BR"-->
<!--      v-click-outside="hideEmojiView"-->
<!--      :customEmojis="emojis"-->
<!--      :customCategories="emojiCategories"-->
<!--      @select="onSelectEmoji"-->
<!--    />-->
    <audio controls="controls" hidden src="../assets/ding.mp3" ref="audio"></audio>
  </div>
</template>

<script>
  import wfc from "@/utils/wfc/client/wfc";

  import { getInfoList,getRecord,readMessage,sendingChat,revocation } from '@/api/login'
  import { VEmojiPicker, emojisDefault, categoriesDefault } from "v-emoji-picker";
  import StickerMessageContent from "@/utils/stickerMessageContent";
  import {parser as emojiParse} from '@/utils/wfc/emoji';
  import ConversationInfo from "@/utils/wfc/model/conversationInfo";

  import Cookies from "js-cookie";
  export default {
    name: "Index",
    data() {
      return {
        // 版本号
        version: "3.8.5",
        activeNames: ['1'],
        selectIndex: '', //选中的索引值
        selectIndex2: '', //移入移出索引值
        count: 0,
        userAvr:'',//用户头像
        keFuAvr:'',//客服头像
        subAdministratorIndex: '', //子管理员列表选中的索引值
        customerServiceIndex: '', //客服列表选中的索引值
        subAdministratorId:'',//选中的子管理员id
        customerServiceId:'',//客服会话列表选中的id
        searchInput: '', //搜索框的值
        textValue:'',//文本输入框
        chatName:'',//对方昵称
        childAdmin:{
          "current": 1,
          "size": 15,
          "query": {
            "type": "0", //0:获取子客服信息  1：获取客服信息 2:获取用户信息
            "id": Cookies.get("userId") //当前登录人id
          }
        },
        keFu:{
          "current": 1,
          "size": 15,
          "query": {
            "type": "1", //0:获取子客服信息  1：获取客服信息 2:获取用户信息
            "id": '' //选中的客服id
          }
        },
        customerService:{
          "current": 1,
          "size": 15,
          "query": {
            "type": "2", //0:获取子客服信息  1：获取客服信息 2:获取用户信息
            "id":Cookies.get("userId"), //选中的用户id
            'searchUserId':'',//搜索的id
          }
        },
        record:{
          "current": 1,
          "size": 15,
          "query": {
            "dialoId": '' //选中的子管理员id
          }
        },
        recordTotal:0,//聊天记录条数
        recordList:[],//聊天记录列表
        customerServiceTotal:0,
        customerServiceList:[],
        keFuTotal:0,
        keFuList:[],
        childAdminTotal:0,
        childAdminList:[],//子管理员列表
        dataType:Cookies.get("dataType"),
        strDialoId:'',//接收人id
        substituteId:'',//消息发送替代人id 子管理员id
        strId:'',//接收人id
        showEmojiDialog:false,
        emojis: emojisDefault,
        emojiCategories: categoriesDefault,
        fileList:[],
        paramsUpload:{
          userId:Cookies.get("userId"),
        },
        headersUpload:{
          account:Cookies.get("account")
        }
      };
    },
    components: {
      VEmojiPicker
    },
    mounted() {
      console.log(window.screen.availHeight,window.screen,'window.innerHeight')
      // 添加socket通知监听
      window.addEventListener('onmessageWS', this.getSocketData)

      let params = {
        "current": 1,
        "size": 15,
        "query": {
          "type": this.dataType, //0:获取子客服信息  1：获取客服信息 2:获取用户信息
          "id": Cookies.get("userId") //当前登录人id
        }
      }
      getInfoList(params).then(res => {
        if(this.dataType==0){
          this.childAdminList = res.data.list
          this.childAdminTotal = res.data.total
        }else if(this.dataType==1){
          this.keFuList =  res.data.list
          this.keFuTotal = res.data.total
          this.subAdministratorIndex = 0
        }else if(this.dataType==2){
          this.customerServiceList = res.data.list
          this.customerServiceTotal = res.data.total
          this.customerServiceIndex = 0
        }

      })
    },
    computed: {
      searchMethod() {
        return this.list.filter(value => {
          return value.name.match(this.searchInput)
        })
      }
    },
    methods: {
      chehui(item,index){
        console.log(item,index,this.strDialoId)
        let params = {
          "fromId": item.strFromId, //发送人id
          "toId": item.strToId, //接收人id
          "dialoId": item.strDialoId, //会话id
          "msgType": "6", //0 单聊  2 群聊 6客服
          "msgId": item.strMsgId //消息id
        }
        console.log(params,'dasdasds')
        this.$confirm('是否确认撤回消息?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          revocation(params).then(res => {
            if(res.code==200){
              this.$message({
                type: 'success',
                message: '撤回成功!'
              });
              getRecord(this.record).then(res => {
                this.recordList = res.data.list
                this.recordTotal = res.data.total
                console.log(res,'213123')
                this.scrollToBottom()
              })
            }else{
              this.$message({
                type: 'info',
                message: res.msg
              });
            }

            item.type==99
            return
          })
        }).catch(() => {
          // this.$message({
          //   type: 'info',
          //   message: '已取消删除'
          // });
        });

      },
      uploadSuccess(val,e,w){
        console.log(val.data[0],e,w,'返回的图片')

        // if (this.textValue == '') {
        //   this.$message({
        //     showClose: true,
        //     message: '消息不能为空'
        //   });
        //   return
        // } else {
          // this.chatRecordList.push(params)
          let params = {
            "context": JSON.stringify(val.data[0]), //聊天内容
            "toType":0, //接收人类型  0:用户 1：客服
            "toId": this.strId, //接收人id
            "type": 1, //消息类型（0:文本 1：图片  2：语音 3：礼物  4：动态图片）
            "fromId": this.dataType==2?Cookies.get('userId'):this.customerServiceId, //发送人id
            "fromType": 1 , //发送人类型  0:用户 1：客服
            "substituteId":this.subAdministratorId,//代替人id
          }
          sendingChat(params).then(res => {
            this.fileList = []
            console.log(res,'dadsad')
            let item = res.data.msgTypeDtos[0].data[0]
            item.position='1'
            this.recordList.push(item)
            this.textValue = ''
            this.$refs.textarea.focus()
            this.scrollToBottom()
            getRecord(this.record).then(res => {
              this.recordList = res.data.list
              this.recordTotal = res.data.total
              console.log(res,'213123')
              this.scrollToBottom()
            })
          })
        // }
      },
      beforeUpdate(list){
        console.log(list,'dasdasd')
      },
      handleRemove(file, fileList) {
        console.log(file, fileList);
      },
      handlePreview(file) {
        console.log(file);
      },
      handleExceed(files, fileList) {
        this.fileList = []
        this.$message.warning(`当前限制选择 3 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
      },
      beforeRemove(file, fileList) {
        return this.$confirm(`确定移除 ${ file.name }？`);
      },
      toggleEmojiView() {
        this.showEmojiDialog = !this.showEmojiDialog;
        console.log(this.showEmojiDialog)
        this.focusInput();
      },
      onSelectEmoji(emoji) {
        this.showEmojiDialog = false;
        this.textValue = this.textValue +emoji.data
        this.focusInput();
      },

      focusInput() {
        this.$nextTick(() => {
          if (this.$refs['textarea']) {
            this.$refs['textarea'].focus();
            console.log('textarea end')
          }
        })
      },
      hideEmojiView(e) {
        if (e.target.id !== 'showEmoji') {
          this.showEmojiDialog = false;
        }
      },
      searchInputEven(val){
        console.log(val)
        let params = {
          "current": 1,
          "size": 15,
          "query": {
            "type": "2", //0:获取子客服信息  1：获取客服信息 2:获取用户信息
            "id":this.customerService.query.id, //选中的用户id
            'searchUserId':val,//搜索的id
          }
        }
        this.customerServiceList = []
        this.customerServiceTotal = 0
        this.customerService.current = 1
        getInfoList(params).then(res => {
          this.customerServiceList = res.data.list
          this.customerService.current = res.data.current
          this.customerService.size = res.data.size
          this.customerServiceTotal = res.data.total
        })
        if(val==''){
          this.selectIndex = ''
        }
      },
      convertObjects(val,type){
        try {
          let newVal = JSON.parse(val)
          if(type==0){
            return newVal.minPath
          }else if(type==1){
            return newVal.maxPath
          }
        }catch (e) {
          return ''
        }

      },
      customerServiceLoad(val){
        console.log(val,'分页执行')
        console.log((this.customerService.current*this.customerService.size)<this.customerServiceTotal)
        if((this.customerService.current*this.customerService.size)<this.customerServiceTotal){
          this.customerService.current++
          getInfoList(this.customerService).then(res => {
            this.customerServiceList = [...this.customerServiceList,...res.data.list]
            this.customerService.current = res.data.current
            this.customerService.size = res.data.size
            this.customerServiceTotal = res.data.total
          })
        }
        console.log(val)
      },
      getChatconconRecordList(index,item){
        if(this.strDialoId == item.strDialoId&&this.selectIndex!=''){
          return
        }
        this.record.current = 1//切换时将聊天记录页数设置为1
        this.recordTotal = 0//将总数变为0
        this.recordList = []//清空聊天记录
        this.textValue = ''//切换用户时清空文本框内容
        this.selectIndex = index
        this.record.query.dialoId = item.strDialoId
        this.chatName = item.nickName
        this.userAvr = item.avr
        this.strDialoId = item.strDialoId//接收人id
        this.strId = item.strId
        let params = {
          "dialoId": item.strDialoId, //会话id
          "type": "6", //0:单聊 6：客服
          "toId": item.strId //对方id
        }
        item.readyCount = 0
        readMessage(params).then(res => {//消息已读
        })
        getRecord(this.record).then(res => {
          this.recordList = res.data.list
          this.recordTotal = res.data.total
            console.log(res,'213123')
          this.scrollToBottom()
        })
      },
      getCustomerServiceList(index,item){
        if(this.customerService.query.id == item.strId){
          return
        }
        this.customerServiceList = []
        this.customerServiceTotal = 0
        this.customerService.current = 1
        this.selectIndex = ''
        this.recordList = []
        this.customerServiceIndex = index
        this.customerServiceId = item.strId
        this.customerService.query.id = item.strId
        this.keFuAvr = item.avr
        console.log(item,this.keFuAvr,'拿到23213了')
        getInfoList(this.customerService).then(res => {
          this.customerServiceList = [...this.customerServiceList,...res.data.list]
          this.customerService.current = res.data.current
          this.customerService.size = res.data.size
          this.customerServiceTotal = res.data.total
        })
      },
      getKeFuList(index,item){
        if(this.subAdministratorId == item.strId){
          return
        }
        this.customerServiceIndex = ''
        this.keFuList = []
        this.keFuTotal = 0
        this.keFu.current = 1
        if(index!=undefined&&index!=null){
          this.subAdministratorIndex = index
          this.subAdministratorId = item.strId
        }
        this.keFu.query.id = this.subAdministratorId
        getInfoList(this.keFu).then(res => {
          this.keFuList =  [...this.keFuList,...res.data.list]
          this.keFu.current = res.data.current
          this.keFu.size = res.data.size
          this.keFuTotal = res.data.total
          console.log(this.keFu,'拿到了')
        })
      },
      getChildAdminList(){
        getInfoList(this.childAdmin).then(res => {
          this.childAdminList = [...this.childAdminList,...res.data.list]
          this.childAdmin.current = res.data.current
          this.childAdmin.size = res.data.size
          this.childAdminTotal = res.data.total
        })
      },
      childAdminLoad(val){
        console.log((this.childAdmin.current*this.childAdmin.size)<this.childAdminTotal)
        if((this.childAdmin.current*this.childAdmin.size)<this.childAdminTotal){
          this.childAdmin.current++
          this.getChildAdminList()
        }
        console.log(val)
      },
      keFuLoad() {
        // this.count += 10
        if((this.keFu.current*this.keFu.size)<this.keFuTotal){
          this.keFu.current++
          getInfoList(this.keFu).then(res => {
            this.keFuList =  [...this.keFuList,...res.data.list]
            this.keFu.current = res.data.current
            this.keFu.size = res.data.size
            this.keFuTotal = res.data.total
            console.log(this.keFu,'拿到了')
          })
        }
      },
      showScroll () {
        let st = document.getElementById('chat').scrollTop
        if (st === 0) {
          console.log('到顶了;')
          if((this.record.current*this.record.size)<this.recordTotal){
            this.record.current++
            getRecord(this.record).then(res => {
              // this.recordList =  [...res.data.list,...this.recordList]
              for(let i in res.data.list){
                console.log(res.data.list[i],'23132')
                this.$nextTick(()=>{
                  this.recordList.unshift(res.data.list[i])
                })
              }
              // setTimeout(()=>{
              //   this.$nextTick(() => {
              //     let msg = document.getElementsByClassName('chatMain')[0] // 获取对象
              //     let distanceFromBottom = msg.scrollHeight - msg.scrollTop - msg.clientHeight
              //     msg.scrollTop = distanceFromBottom // 滚动高度
              //   })
              // },0)
            })
          }

          // 你的业务逻辑
        }
      },
      // 收到消息处理
      getSocketData(res) {
        if (res.detail.data === 'success' || res.detail.data === 'heartBath') return
        console.log(res,'收到消息了',JSON.parse(res.detail.data))
        let arr = ['6','7','8','9','10','11']
        // this.$refs.audio.currentTime = 0; //从头开始播放提示音

        if(arr.indexOf(JSON.parse(res.detail.data).msgType)!=-1){
          if(JSON.parse(res.detail.data).msgTypeDtos[0].data[0].fromId==this.strId){
            this.recordList.push(JSON.parse(res.detail.data).msgTypeDtos[0].data[0])
          }
          this.scrollToBottom()
          this.$refs.audio.play(); //播放
          let params = {
            "current": 1,
            "size": 15,
            "query": {
              "type": '2', //0:获取子客服信息  1：获取客服信息 2:获取用户信息
              "id": Cookies.get("userId") //当前登录人id
            }
          }
          this.customerService.current = 1
          getInfoList(params).then(res => {
            this.customerServiceList = res.data.list
            this.customerServiceTotal = res.data.total
          })
        }

        // let data = JSON.parse(res.detail.data)
        // if (data.msgStatus == 3) { //接收到当前真实用户发来的消息
        //   this.chatRecordList.push(data)
        //   this.scrollToBottom()
        // }
        // let index2 = null //当前聊天的真实用户在聊天列表中的索引值
        // if (data.msgStatus == 4) { //接收到其它真实用户发送的消息
        //   if (this.userList.find(item => item.userId == data.userId) != undefined) {
        //     if (!this.tableShow) { //在聊天详情页时 将新消息置顶到第一位
        //       let index = null //新发消息用户在聊天列表中的索引值
        //       for (let i = 0; i < this.userList.length; i++) {
        //         if (this.userList[i].userId == data.userId) {
        //           index = i
        //         }
        //       }
        //       this.userList.unshift(this.userList.splice(index, 1)[0])
        //     }
        //     let item = this.userList.find(item => item.userId == data.userId)
        //     item.type = 1 //表示当前有新消息
        //     this.key++
        //   } else {
        //     this.userList.unshift(data)
        //   }
        //   for (let j = 0; j < this.userList.length; j++) {
        //     if (this.userList[j].userId == this.id) {
        //       index2 = j
        //     }
        //   }
        //   this.userIndex = index2
        // }
        // if (data.msgStatus == 1) { //接收到了 真实用户发送的消息
        //   let item = this.result.find(item => item.userId == data.userId)
        //   let index = null
        //   for (let i = 0; i < this.result.length; i++) {
        //     if (this.result[i].userId == data.userId) {
        //       index = i
        //     }
        //   }
        //   if (item != undefined) {
        //     item.type = 1 //为1时表示有新消息
        //     this.$set(this.result, index, item)
        //   }
        //   if (this.tableShow) { //不在聊天详情页时才提醒新消息
        //     if (this.notifyShow) {
        //       this.$notify.info({
        //         title: '消息提醒',
        //         message: '实时聊天有新的消息'
        //       });
        //       this.notifyShow = false
        //     }
        //     window.setTimeout(() => {
        //       this.notifyShow = true
        //     }, 2000)
        //
        //   }
        // }
        console.log('实时聊天', JSON.parse(res.detail.data))
        // ...业务处理
      },
      clickUserItem(index, item) { //切换聊天对象时 重新赋值当前聊天对象的用户userId以及用户名称
        this.userList[index].type = 0 //表示消除新消息提醒
        this.chatRecordList = []
        this.userIndex = index
        this.userName = item.nickName
        this.id = item.userId
        this.userImg = this.userList[this.userIndex].avr
        this.getTakeNotes()
        let params = {
          status: 11,
          innerUserId: this.userId, //真实用户id
          zsUserId: this.id //内部用户id
        }
        this.serviceWS(params)
      },
      previousStep() { //返回到内部用户选择页面
        this.tableShow = true
      },
      transmitByRadio(value) { //点击发送消息
        console.log(this.textValue == ' ')
        if (this.textValue == '') {
          this.$message({
            showClose: true,
            message: '消息不能为空'
          });
          return
        } else {
          // this.chatRecordList.push(params)
          let params = {
            "context": this.textValue, //聊天内容
            "toType":0, //接收人类型  0:用户 1：客服
            "toId": this.strId, //接收人id
            "type": 0, //消息类型（0:文本 1：图片  2：语音 3：礼物  4：动态图片）
            "fromId": this.dataType==2?Cookies.get('userId'):this.customerServiceId, //发送人id
            "fromType": 1 , //发送人类型  0:用户 1：客服
            "substituteId":this.subAdministratorId,//代替人id
          }
          this.textValue = ''
          sendingChat(params).then(res => {
            let item = res.data.msgTypeDtos[0].data[0]
            item.position='1'
            this.recordList.push(item)
            this.$refs.textarea.focus()
            this.scrollToBottom()
            getRecord(this.record).then(res => {
              this.recordList = res.data.list
              this.recordTotal = res.data.total
              console.log(res,'213123')
              this.scrollToBottom()
            })
          })
          // this.$http({
          //   url: this.$http.adornUrl('/admin/ucenter/sendZsMsg'),
          //   method: 'post',
          //   data: params
          // }).then(({
          //   data
          // }) => {
          //   if (data && data.code === 200) {
          //     this.textValue = ''
          //     this.$refs.textarea.focus()
          //     this.scrollToBottom()
          //   }
          // })
        }
      },
      getDataList() { //获取所有内部用户数据
        this.$http({
          url: this.$http.adornUrl('/admin/ucenter/getInfo'),
          method: 'get',
          data: this.$http.adornParams({})
        }).then(({
          data
        }) => {
          if (data && data.code === 200) {
            console.log(data.data, '内部用户数据列表')
            this.result = data.data
          }
        })
      },
      getInternalUsers(userId) {
        this.$http({
          url: this.$http.adornUrl('/admin/ucenter/getInnerList/' + userId),
          method: 'get',
          data: this.$http.adornParams({})
        }).then(({
          data
        }) => {
          if (data && data.code === 200) {
            console.log(data.data, '内部用户聊天列表')
            this.userList = data.data
            if (this.userList.length >= 1) {
              this.id = data.data[this.userIndex].userId //真实用户id
              this.userName = data.data[this.userIndex].nickName
              this.userImg = this.userList[this.userIndex].avr //拿取真实用户头像
              this.getTakeNotes(this.userId, this.id) //查询当前用户的聊天记录
              let params = {
                status: 11,
                innerUserId: this.userId, //真实用户id
                zsUserId: this.id //内部用户id
              }
              this.serviceWS(params)
            }
          }
        })
      },
      getTakeNotes(userId, id) { //第一个参数是内部用户的userId  第二个参数是真实用户的userId
        this.$http({
          url: this.$http.adornUrl('/admin/ucenter/getPageInner'),
          method: 'post',
          data: {
            "fromUserId": this.userId, //内部用户id
            "toUserId": this.id //真实用户id
          }
        }).then(({
          data
        }) => {
          if (data && data.code === 200) {
            this.chatRecordList = data.data.reverse()
            this.scrollToBottom()
            console.log(this.chatRecordList, '聊天记录')
          }
        })
      },
      // 监听键盘回车阻止换行并发送
      handlePushKeyword(e) {
          if (!e.shiftKey && e.keyCode == 13) {
            e.cancelBubble = true; //ie阻止冒泡行为
            e.stopPropagation();//Firefox阻止冒泡行为
            e.preventDefault(); //取消事件的默认动作*换行
            //以下处理发送消息代码
            // onSendMsg();
            console.log(this.textarea);
            this.transmitByRadio(); //发送文本

          }
        // event.preventDefault(); // 阻止浏览器默认换行操作
      },
      scrollToBottom() { //将滚动条移动至最底部
          this.$nextTick(() => {
            setTimeout(()=>{
              let chat = this.$el.querySelector("#chat")
              console.log(chat,chat.scrollHeight)
              chat.scrollTop = chat.scrollHeight+50
            },0)
          })
      },
      clickItem(index, data) { //点击聊天事件
        data.type = 0 //点击后将新消息提醒取消
        this.$set(this.result, index, data)
        this.tableShow = false
        this.userId = data.userId //内部用户id
        this.name = data.nickName
        this.img = data.avr
        this.getInternalUsers(data.userId)
        this.$nextTick(() => {
          // 页面首次展示时滚动条定位底部
          this.scrollToBottom()
        })
      },
      // 每页数
      sizeChangeHandle(val) {
        this.size = val
        this.current = 1
        this.getDataList()
      },
      // 当前页
      currentChangeHandle(val) {
        this.current = val
        this.getDataList()
      },
      // 关闭el-image遮罩层
      handleClickItem() {
        this.$nextTick(() => {
          // 获取遮罩层dom
          let domImageMask = document.querySelector('.el-image-viewer__mask')
          if (!domImageMask) {
            return
          }
          domImageMask.addEventListener('click', () => {
            // 点击遮罩层时调用关闭按钮的 click 事件
            document.querySelector('.el-image-viewer__close').click()
          })
        })
      },
      serviceWS(data) { //全局的websoket向服务器发送消息的事件
        this.$EventBus.$emit('serviceWS', data)
      },
      goTarget(href) {
        window.open(href, "_blank");
      },
      handleChange(val) {
        console.log(val);
      }
    }
  };
</script>
<style>
  .el-collapse-item__header{
    padding-left: 10px;
  }
  .el-textarea__inner{
    padding-top: 38px;
    padding-bottom: 58px;
  }
</style>
<style scoped lang="scss">

.chatItem {
  width: 100%;
  height: auto;
  font-size: 16px;
}
.home{
  height: calc(100vh - 50px);

}
  .main {
    display: flex;
    justify-content: space-between;
    height: 100%;
  }

  .infinite-list {
    width: 13vw;
    height: calc(100vh - 50px);
  }

  .subAdministrator {
    width: 100%;
    height: 90px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #F6F8FF;
    position: sticky;
    top: 0;
    right: 0;
    left: 0;
    border-radius: 0px 0px 0px 0px;
  }

  .subAdministratorItem {
    width: 100%;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 21px;
    border-radius: 0px 0px 0px 0px;
    background-color: #F6F8FF;
    opacity: 1;
  }

  .subAdministratorItem:hover {
    background: #ECF3FF !important;
  }

  .customerService {
    width: 100%;
    height: 90px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #F6F8FF;
    position: sticky;
    top: 0;
    right: 0;
    left: 0;
    border-radius: 0px 0px 0px 0px;
  }

  .customerServiceItem {
    width: 100%;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 21px;
    border-radius: 0px 0px 0px 0px;
    opacity: 1;
  }

  .customerServiceItem:hover {
    background: #ECF3FF !important;
  }
  .chatCenter{
    overflow: hidden;
    width: 100%;
    height: 100%;
  }
  .chatButtom{
    width: 100%;
    height: 362px;
    position: relative;
  }
  .imgBox{
    position: absolute;
    top: 10px;
    left: 16px;
    z-index: 99;
    width: 65px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .mainLeft {
    width: 298px;
    // padding-left:20px;
    // padding-right: 10px;
    height: 949px;
    //overflow-y: scroll;
  }

  .mainRight {
    flex: 1;
    height: 100%;
    min-height: 800px;
  }

  .mainLeftItem {
    width: 100%;
    height: 114px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 10px 0 0;
  }

  .mainLeftItemBox {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-left: 11px;
  }
  .mainLeftItemBox2{
    width: 270px;
    height: 32px;
    overflow:hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    display: -webkit-box;
    -webkit-box-orient: vertical;

  }
  .mainLeftItemBox:nth-child(2) {
    margin-top: 16px;
  }

  .mainLeftItem:hover {
    background: #ECF3FF !important;
  }

  .centerLeft {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    width: 70%;
    height: 100%;
    border: 1px solid #ECF3FF;
    overflow: hidden;
  }

  .chatTopTitle {
    width: 100%;
    height: 90px;
    background: #fff;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ECF3FF;
  }

  .centerRight {
    width: 30%;
    height: 100%;
    background: #F6F8FF;
    border: 1px solid #ECF3FF;
    padding: 31px 20px;
  }

  .mainRightCenter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
  }

  .infoTitle {
    font-size: 16px;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #4E5969;
    line-height: 28px;
  }




  .userItem {
    width: 100%;
    height: 70px;
    cursor: pointer;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #ccc;
  }

  .chatMain {
    width: 100%;
    /* height: calc(100% - 37px); */
    max-height: 626px;
    padding: 10px 10px 0;
    padding-bottom: 16px;
    box-sizing: border-box;
    overflow-y: auto;
  }

  .chatItem {
    width: 100%;
    height: auto;
    font-size: 16px;
  }

  .mainRight {
    width: 80%;
    border: 1px solid #ccc;
    border-left: none;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .mainRightTop {
    width: 100%;
    height: 100%;
    border-bottom: 1px solid #ccc;
  }

  .mainRightBottom {
    width: 100%;
    height: 136px;
    padding: 10px;
    box-sizing: border-box;
  }

  .chatTop {
    width: 100%;
    height: 37px;
    display: flex;
    justify-content: center;
    align-items: center;
    //background-image: url('../../../assets/img/liaoTian.png');
    background-size: 50% 100%;
    background-repeat: no-repeat;
    border-bottom: 0.5px solid #eeeeee;
  }

  .wrap {
    height: 100%;
    width: 100%;
    background-color: #f2f2f2;
    margin: auto;
    transform: translateY(10%);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
    border-radius: 10px;
  }

  .infoBottom {
    height: 30%;
    display: flex;
    flex-direction: column;
  }

  /* 输入框 */
  .infoInput {
    height: 58%;
    width: 100%;
    border: none;
    resize: none;
    padding: 10px;
    box-sizing: border-box;
    background-color: #f2f2f2;
    color: #434343;
  }

  .fasong {
    height: 30px;
    width: 80px;
    background-color: #e8e8e8;
    text-align: center;
    line-height: 30px;
    border-radius: 4px;
    color: #58df4d;
    margin-top: 1%;
    align-self: flex-end;
    margin-right: 20px;
    cursor: pointer;
  }

  .infoIcon {
    height: 40px;
    width: 100%;
    display: flex;
    align-items: center;
  }

  .infoIcon i {
    font-size: 24px;
    color: #676767;
    margin-left: 15px;
    cursor: pointer;
  }

  .head_portrait2 {
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
  }

  /* 列表和信息 */
  .infoBox {
    height: 90%;
    width: 100%;
    display: flex;
  }

  /* 用户列表大盒子 */
  .userList {
    height: 100%;
    width: 300px;
    border-right: 1px solid #ccc;
    display: flex;
    flex-direction: column;
  }

  /* 用户列表 */
  .userListBox {
    flex: 1;
    width: 100%;
    overflow: auto;
  }

  /* 信息外层盒子 */
  .infoList {
    height: 100%;
    width: 72%;
  }

  /* 信息列表 */
  .infoTop {
    height: 70%;
    width: 100%;
    border-bottom: 1px solid #ccc;
    padding: 10px;
    box-sizing: border-box;
    overflow: auto;
  }

  /* 对方发的信息样式 */
  .chatInfoLeft {
    min-height: 70px;
    margin-left: 10px;
    margin-top: 10px;
    display: flex;
  }

  .chatLeft {
    margin-left: 15px;
    flex: 1;
  }

  .chatLeft .text {
    color: #434343;
    margin-top: 8px;
    background-color: #e3e3e3;
    display: inline-block;
    padding: 6px 10px;
    border-radius: 10px;
    max-width: 50%;
    /* 忽略多余的空白，只保留一个空白 */
    white-space: normal;
    /* 换行显示全部字符 */
    word-break: break-all;
    white-space: pre-wrap;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
  }

  /* 自己发的信息样式 */
  .chatInfoRight {
    height: 70px;
    margin-left: 10px;
    margin-top: 10px;
    display: flex;
    flex-direction: row-reverse;
  }

  .chatRight {
    margin-right: 15px;
    flex: 1;
    /* 用align-items把元素靠右对齐 */
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  .chatRight .text {
    color: #434343;
    margin-top: 8px;
    background-color: #95ec69;
    display: inline-block;
    padding: 6px 10px;
    border-radius: 10px;
    max-width: 50%;
    /* 忽略多余的空白，只保留一个空白 */
    white-space: normal;
    /* 换行显示全部字符 */
    word-break: break-all;
    white-space: pre-wrap;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
  }

  .searchBox {
    padding: 4px 2px;
    border-bottom: 1px solid #ededed;
  }

  .input-with-select {
    width: 80%;
    margin-right: 2%;
  }

  /* 点击用户变色 */
  .userFlexAct {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
    border-bottom: 1px solid #608fff;
    cursor: pointer;
    background-color: #608fff;
  }

  /* 用户默认颜色 */
  .userFlex {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
    border-bottom: 1px solid #e8e8e8;
    cursor: pointer;
  }

  /* 用户名 */
  .userName {
    width: 100px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 简略信息 */
  .userInfo {
    width: 100px;
    font-size: 14px;
    color: #ccc;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 3px;
  }
</style>
