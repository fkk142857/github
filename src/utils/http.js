import axios from 'axios'


const httpInstance = axios.create({
  // 走 vite 代理,避免跨域;代理会把 /api 前缀去掉并转发到真实接口
  baseURL: '/api',
  timeout: 5000,
})

//拦截器
//请求拦截器
httpInstance.interceptors.request.use(
  (config) => {
    //在发送请求之前做些什么
    return config
  }, (e) => Promise.reject(e)
)
//响应式拦截器
httpInstance.interceptors.response.use(res => res.data, (e) => {
  return Promise.reject(e)
})

export default httpInstance
