//封装分类数据业务相关代码

import { ref, onmounted } from 'vue'
import { getCategoryAPI } from '@/apis/category'
import { onBeforeRouteUpdate } from 'vue-router'
export function useCategory() {
  const categoryData = ref([])
  const getCategory = async () => {
    const res = await getCategoryAPI()
    categoryData.value = res.data.category.list
  }
  onmounted(() => getCategory())

  onBeforeRouteUpdate(() => {
    getCategory()
  })
  return { categoryData }
}
