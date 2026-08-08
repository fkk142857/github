import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout.js'


export const useCategoryStore = defineStore('category', () => {
  const categoryList = ref([])
  const getCategoryList = async () => {
    const res = await getCategoryAPI()
    console.log('获取头部导航列表', res)
    categoryList.value = res.result
  }
  return { categoryList, getCategoryList }
})

