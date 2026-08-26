import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/userStore'
// 注意:不能在这里顶层 import router——router → 页面组件 → api → http 会形成循环依赖,
// HMR 更新 http.js 时触发 "Cannot access 'xxx' before initialization" 报错,只能在用到时动态 import

const httpInstance = axios.create({
  // 走 vite 代理,避免跨域;代理会把 /api 前缀去掉并转发到真实接口
  baseURL: '/api',
  // 注意:后端订单等接口响应较慢(实测超 5 秒),超时时间调大到 15 秒,否则会因超时中断请求
  timeout: 15000,
})

//拦截器
//请求拦截器
httpInstance.interceptors.request.use(
  (config) => {
    //1.从pinia获取token数据
    const userStore = useUserStore()
    //2.按照后端的要求，将token数据拼接在url中
    const token = userStore.userInfo.token
    if (token) {

      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }, (e) => Promise.reject(e)
)

// 防止并发多个请求同时 401 时重复弹窗/跳转
let handlingTokenInvalid = false

//响应式拦截器
httpInstance.interceptors.response.use(res => res.data, (e) => {
  const message = e.response?.data?.message || ''
  // token 过期/无效:后端返回 401 或 message 提示"token校验失败"等
  // 本地持久化的旧 token 已失效,继续携带会导致所有接口都失败,必须清除登录态
  const isTokenInvalid = e.response?.status === 401 || /token|登录/.test(message)
  if (isTokenInvalid) {
    if (!handlingTokenInvalid) {
      handlingTokenInvalid = true
      // 1. 清除本地无效登录态(避免后续请求继续携带失效 token)
      const userStore = useUserStore()
      userStore.clearUserInfo()
      // 2. 提示并跳转登录页,登录成功后回跳当前页面
      ElMessage({
        type: 'warning',
        message: '登录状态已失效，请重新登录'
      })
      // 动态 import router,避免循环依赖
      import('@/router').then(({ default: router }) => {
        router.push({
          path: '/login',
          query: { redirect: router.currentRoute.value.fullPath }
        })
      })
      // 3. 短暂延时后重置标志,允许后续真正的 401 再次被处理
      setTimeout(() => { handlingTokenInvalid = false }, 1000)
    }
    // 已在处理中,静默返回,避免重复提示
    return Promise.reject(e)
  }
  // 502/网络错误时 e.response 可能为 undefined,用可选链保护,避免二次崩溃
  ElMessage({
    type: 'warning',
    message: message || '网络请求失败，请稍后重试'
  })
  return Promise.reject(e)
})

export default httpInstance
