//封装购物车模块
import { ref, computed } from 'vue'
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

  // 删除购物车商品(按 skuId)
  const delCart = (skuId) => {
    // 通过 filter 过滤出与传入的 skuId 不相同的商品，生成一个新数组
    cartList.value = cartList.value.filter((item) => item.skuId !== skuId)
  }

  // 计算属性:购物车总件数
  //reduce 方法可以累加数组中的元素，返回一个值
  const allCount = computed(() => cartList.value.reduce((sum, item) => sum + item.count, 0))

  // 计算属性:购物车总价
  const allPrice = computed(() => cartList.value.reduce((sum, item) => sum + item.price * item.count, 0))

  return { cartList, addCart, delCart, allCount, allPrice }
}, {
  persist: true
})
