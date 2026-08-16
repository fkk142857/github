//管理用户数据
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '../apis/user'


export const useUserStore = defineStore('user', () => {
  // 定义用户数据的state
  const userInfo = ref({})

  // 定义接口数据的action函数
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    // 保存用户信息
    userInfo.value = res.result
    // // 保存用户信息到本地
    // localStorage.setItem('userInfo', JSON.stringify(res))
  }
  //以对象的格式return，state和action
  return { userInfo, getUserInfo }
}, {
  persist: true
}
)
