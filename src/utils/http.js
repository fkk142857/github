import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/user'

const httpInstance = axios.create({
  // 走 vite 代理,避免跨域;代理会把 /api 前缀去掉并转发到真实接口
  baseURL: '/api',
  timeout: 5000,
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
//响应式拦截器
httpInstance.interceptors.response.use(res => res.data, (e) => {
  ElMessage({
    type: 'warning',
    message: e.response.data.message
  })
  return Promise.reject(e)
})

export default httpInstance
