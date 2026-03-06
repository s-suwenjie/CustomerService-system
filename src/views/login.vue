<template>
  <div class="login">
    <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form">
      <h3 class="title">登录客服系统</h3>
      <h4 class="title2">登录客服系统</h4>
      <el-form-item prop="account">
        <el-input
          v-model="loginForm.account"
          type="text"
          auto-complete="off"
          placeholder="请输入应用标识"
        >
          <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="id">
        <el-input
          v-model="loginForm.id"
          type="text"
          auto-complete="off"
          placeholder="请输入用户ID"
        >
          <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          v-model="loginForm.password"
          type="password"
          auto-complete="off"
          placeholder="请输入用户密码"
          show-password
          @keyup.enter.native="handleLogin"
        >
          <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="code" v-if="captchaEnabled">
        <el-input
          v-model="loginForm.code"
          auto-complete="off"
          placeholder="验证码"
          style="width: 63%"
          @keyup.enter.native="handleLogin"
        >
          <svg-icon slot="prefix" icon-class="validCode" class="el-input__icon input-icon" />
        </el-input>
        <div class="login-code">
          <img :src="codeUrl" @click="getCode" class="login-code-img"/>
        </div>
      </el-form-item>
      <el-checkbox v-model="rememberMe" style="margin:0px 0px 25px 0px;">记住密码</el-checkbox>
      <el-form-item style="width:100%;">
        <el-button
          :loading="loading"
          size="medium"
          type="primary"
          style="width:100%;"
          @click.native.prevent="handleLogin"
        >
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
        <div style="float: right;" v-if="register">
          <router-link class="link-type" :to="'/register'">立即注册</router-link>
        </div>
      </el-form-item>
    </el-form>
    <!--  底部  -->
    <div class="el-login-footer">
      <span>Copyright © 2018-2023 ruoyi.vip All Rights Reserved.</span>
    </div>
  </div>
</template>

<script>
import { getCodeImg,pcUserLogin,getIpAndPort } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from '@/utils/jsencrypt'
import { getRouters } from '@/api/menu'
import router, { constantRoutes, dynamicRoutes } from '@/router'
import { filterDynamicRoutes } from '@/store/modules/permission'

export default {
  name: "Login",
  data() {
    return {
      codeUrl: "",
      rememberMe: false,
      loginForm: {
        account:'',
        id: "",
        password: "",
        // rememberMe: false,
        // code: "",
        // uuid: ""
      },
      loginRules: {
        account: [
          { required: true, trigger: "blur", message: "请输入标识" }
        ],
        id: [
          { required: true, trigger: "blur", message: "请输入您的账号" }
        ],
        password: [
          { required: true, trigger: "blur", message: "请输入您的密码" }
        ]
      },
      loading: false,
      // 验证码开关
      captchaEnabled: false,
      // 注册开关
      register: false,
      redirect: undefined
    };
  },
  watch: {
    $route: {
      handler: function(route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  created() {
    // this.getCode();
    this.getCookie();
  },
  methods: {
    getCode() {
      getCodeImg().then(res => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled;
        if (this.captchaEnabled) {
          this.codeUrl = "data:image/gif;base64," + res.img;
          this.loginForm.uuid = res.uuid;
        }
      });
    },
    getCookie() {
      const id = Cookies.get("id");
      const password = Cookies.get("password");
      const account = Cookies.get("account");
      const rememberMe = Cookies.get('rememberMe')
      // this.loginForm = {
        this.loginForm.id=id === undefined ? this.loginForm.id : id,
          this.loginForm.account=account === undefined ? this.loginForm.account : account,
          this.loginForm.password=password === undefined ? this.loginForm.password : decrypt(password),
        this.rememberMe=rememberMe === undefined ? false : Boolean(rememberMe)
      // };
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          // this.loading = true;
          if (this.rememberMe) {
            Cookies.set("id", this.loginForm.id, { expires: 30 });
            Cookies.set("password", encrypt(this.loginForm.password), { expires: 30 });
            Cookies.set("account", this.loginForm.account, { expires: 50 });
            Cookies.set('rememberMe', this.rememberMe, { expires: 30 });
          } else {
            Cookies.remove("id");
            Cookies.remove("password");
            // Cookies.remove("account");
            Cookies.remove('rememberMe');
          }
          // this.$store.dispatch("Login", this.loginForm).then(() => {
          // this.$router.push("/electronicContract")
          //   this.$router.push({ path: this.redirect || "/" }).catch(()=>{});
          // }).catch(() => {
          //   this.loading = false;
          //   if (this.captchaEnabled) {
          //     this.getCode();
          //   }
          // });
          Cookies.set("account", this.loginForm.account, { expires: 50 });
          Cookies.set("userId", this.loginForm.id, { expires: 30 });
          let params = {
            id:this.loginForm.id,
            password:this.loginForm.password
          }
          pcUserLogin(params).then(res => {
            console.log(res,'res')
            if(res.code!=200){
              this.$message.error(res.msg);
              return
            }
            Cookies.set("dataType", res.data);
            this.$message({
              message: '登录成功',
              type: 'success'
            });

            this.$router.push({ path: this.redirect || "/" }).catch(()=>{});
          })

        }
      });
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss">
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.png");
  background-size: cover;
}
.title {
  font-size: 24px;
  margin: 0px auto 20px auto;
  text-align: left;
  font-weight: normal;
  color: #1D2129;
}
.title2{
  font-size: 16px;
  color: #86909C;
}
.login-form {
  border-radius: 6px;
  background: #ffffff;
  width: 574px;
  height: 500px;
  padding: 60px 106px 70px 106px;
  position: relative;
  right: -26%;
  top: 2%;
  .el-input {
    height: 38px;
    input {
      height: 38px;
    }
  }
  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 2px;
  }
}
.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}
.login-code {
  width: 33%;
  height: 38px;
  float: right;
  img {
    cursor: pointer;
    vertical-align: middle;
  }
}
.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}
.login-code-img {
  height: 38px;
}
</style>
