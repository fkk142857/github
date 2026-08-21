//封装购物车模块
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI, updateCartAPI, mergeCartApi } from '../apis/cart'


export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)
  // 1. 定义 state
  const cartList = ref([])

  //抽象获取最新购物车列表action函数
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }
  // 2. 定义 action
  const addCart = async (goods) => {
    const { skuId, count } = goods
    if (isLogin.value) {
      //登陆后的加入购车逻辑、
      await insertCartAPI({ skuId, count })
      updateNewList()
    } else {
      //添加购物车操作
      //已填加-- count + 1
      //没有添加过 - 直接push
      //思路：通过匹配传递过来的商品对象中的skuID能不能在cartList中找到，如果能找到，就是添加过
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        // 添加过
        item.count += 1
      } else {
        // 没有添加过
        cartList.value.push(goods)
      }
    }

  }

  // 删除购物车商品(按 skuId)
  const delCart = async (skuId) => {
    if (isLogin.value) {
      // 后端要求 ids 是数组，把单个 skuId 包成数组传入
      await delCartAPI([skuId])
      updateNewList()
    } else {
      // 先找到要删除商品的下标
      const idx = cartList.value.findIndex((item) => item.skuId === skuId)
      // 找到才删除(找不到时 findIndex 返回 -1，需要避免误删)
      if (idx !== -1) cartList.value.splice(idx, 1)
    }
  }
  //退出登陆后，清除购物车
  const clearCart = () => {
    cartList.value = []
  }
  // 计算属性:购物车总件数
  //reduce 方法可以累加数组中的元素，返回一个值
  const allCount = computed(() => cartList.value.reduce((sum, item) => sum + item.count, 0))

  // 计算属性:购物车总价
  const allPrice = computed(() => cartList.value.reduce((sum, item) => sum + item.price * item.count, 0))

  // 单选:切换某个商品(skuId)的选中状态
  const singleCheck = async (skuId, selected) => {
    //通过skuId找到要修改的那一项，让后把他的selected修改为传过来的selected
    //find方法是找出数组中第一个满足条件的元素，返回这个元素本身；找不到则返回undefined
    const item = cartList.value.find((item) => item.skuId === skuId)
    if (!item) return
    if (isLogin.value) await updateCartAPI(skuId, { selected })
    item.selected = selected
  }

  // 全选/全不选
  const allCheck = async (selected) => {
    //把cartList中的每一项selected都设置为true（勾选状态）
    if (isLogin.value) {
      await Promise.all(cartList.value.map(item => updateCartAPI(item.skuId, { selected })))
    }
    cartList.value.forEach((item) => { item.selected = selected })
  }

  const updateCount = async (skuId, count) => {
    const item = cartList.value.find(item => item.skuId === skuId)
    if (!item) return
    if (isLogin.value) await updateCartAPI(skuId, { count })
    item.count = count
  }

  const syncCart = async () => {
    if (!isLogin.value) return
    await mergeCartApi(cartList.value.map(item => ({
      skuId: item.skuId,
      selected: item.selected,
      count: item.count
    })))
    await updateNewList()
  }

  // 计算属性:是否全选(列表非空且每件都选中)
  const isAll = computed(() => cartList.value.length > 0 && cartList.value.every((item) => item.selected))

  // 计算属性:已选中的商品件数
  const selectedCount = computed(() => cartList.value.filter((item) => item.selected).reduce((sum, item) => sum + item.count, 0))

  // 计算属性:已选中的商品总价
  const selectedPrice = computed(() => cartList.value.filter((item) => item.selected).reduce((sum, item) => sum + item.price * item.count, 0))

  return { updateNewList, clearCart, cartList, addCart, delCart, allCount, allPrice, singleCheck, allCheck, updateCount, syncCart, isAll, selectedCount, selectedPrice, }
}, {
  persist: true
})
