import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    url: '/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/getInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

// // 获取验证码
// export function getCodeImg() {
//   return request({
//     url: '/captchaImage',
//     headers: {
//       isToken: false
//     },
//     method: 'get',
//     timeout: 20000
//   })
// }
// 登录
export function pcUserLogin(data) {
  return request({
    url: '/pcApi/customer/pcUser/login',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}
//获取websocket地址
export function getIpAndPort(data) {
  return request({
    url: '/pcApi/customer/pcUser/getIpAndPort',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}

//获取子管理客服信息
export function getInfoList(data) {
  return request({
    url: '/pcApi/customer/PCChat/info',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}

//获取聊天记录
export function getRecord(data) {
  return request({
    url: '/pcApi/customer/PCChat/record',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}

//客服发送聊天消息
export function sendingChat(data) {
  return request({
    url: '/pcApi/customer/PCChat/msg',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}

//消息已读
export function readMessage(data) {
  return request({
    url: '/pcApi/chat/chat/flag',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}

//消息撤回
export function revocation(data) {
  return request({
    url: '/pcApi/chat/chat/revocation',
    method: 'post',
    headers: {
      isToken: false
    },
    data: data
  })
}
