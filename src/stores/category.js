import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout.js'


export const useCategoryStore = defineStore('category', () => {
  const categoryList = ref([])
  // 缓存请求 promise：请求进行中时，多个组件同时调用也只会发一次请求
  let getPromise = null

  const getCategoryList = async () => {
    // 已有数据直接返回，不再请求
    if (categoryList.value.length) return categoryList.value
    // 正在请求中就复用同一个 promise，避免并发重复请求
    if (!getPromise) {
      getPromise = getCategoryAPI()
        .then(res => {
          console.log('获取头部导航列表', res)
          categoryList.value = res.result
          return categoryList.value
        })
        .finally(() => {
          // 请求结束后释放，数据已缓存，下次直接命中上方的 length 判断
          getPromise = null
        })
    }
    return getPromise
  }

  return { categoryList, getCategoryList }
})

