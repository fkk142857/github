//封装购物车模块
import { ref } from 'vue'
import { defineStore } from 'pinia'


export const useCartStore = defineStore('cart', () => {
  // 1. 定义 state
  const cartList = ref([])
  // 2. 定义 action
  const addCart = (goods) => {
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
  return { cartList, addCart }
}, {
  persist: true
})
