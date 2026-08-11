// 封装分类数据业务相关代码
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getCategoryDetailAPI } from '@/apis/layout'

export function useCategoryStore() {
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async () => {
    const res = await getCategoryDetailAPI(route.params.id)
    categoryData.value = res.result
  }
  onMounted(() => getCategory())
  // 监听路由参数变化，同一组件复用时重新请求数据
  watch(() => route.params.id, () => getCategory())

  return { categoryData }
}
