import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/user'

// 用户信息模块
//
export const useUserStore = defineStore('user', () => {
  // 读取本地缓存的用户信息,兼容脏数据('null'、非法 JSON 等)
  const readUserInfo = () => {
    try {
      const raw = localStorage.getItem('userInfo')
      const data = raw ? JSON.parse(raw) : {}
      return data && typeof data === 'object' ? data : {}
    } catch {
      return {}
    }
  }

  // 用户信息(token 等),持久化到 localStorage
  // 默认空对象,避免模板里 userInfo.token 访问 null 报错
  const userInfo = ref(readUserInfo())

  // 设置用户信息

  const setUserInfo = (info) => {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  // 登录:调用登录接口,成功后把用户信息(token等)存起来
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    setUserInfo(res.result)
  }

  // 清除用户信息

  const clearUserInfo = () => {
    userInfo.value = {}
    localStorage.removeItem('userInfo')
  }

  return { userInfo, setUserInfo, clearUserInfo, getUserInfo }
})
