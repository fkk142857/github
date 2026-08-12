import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])

  // 添加购物车
  const addCart = (goods) => {
    const existing = cartList.value.find(item => item.skuId === goods.skuId)
    if (existing) {
      existing.count += goods.count
    } else {
      cartList.value.push(goods)
    }
  }

  // 删除购物车商品
  const delCart = (skuId) => {
    cartList.value = cartList.value.filter(item => item.skuId !== skuId)
  }

  // 清空购物车
  const clearCart = () => {
    cartList.value = []
  }

  return { cartList, addCart, delCart, clearCart }
})
