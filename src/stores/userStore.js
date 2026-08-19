import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/user'
import { useCartStore } from './cartStore'
import { mergeCartApi } from '@/apis/cart'
// 用户信息模块(含 token 等)
export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()
  // 用户信息,默认空对象,避免模板里 userInfo.token 访问 null 报错
  const userInfo = ref({})

  // 登录:调用登录接口,成功后把用户信息(token等)存起来
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
    //合并购物车
    //map
    await mergeCartApi(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        count: item.count,
        selected: item.selected
      }
    }))
    cartStore.updateNewList()
  }


  // 清除用户信息(退出登录)
  const clearUserInfo = () => {
    userInfo.value = {}
    // 拿到购物车 store 实例，执行清空购物车的 action
    const cartStore = useCartStore()
    cartStore.clearCart()
  }

  return { userInfo, getUserInfo, clearUserInfo }
}, {
  // 自动持久化:刷新页面不清空登录状态(存储 key 默认是 store id 'user')
  persist: true
})
