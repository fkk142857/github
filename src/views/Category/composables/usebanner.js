//封装轮播图相关的业务代码
import { onMounted, ref } from 'vue'
import { getBannerAPI } from '@/apis/home'

export function useBanner() {
  const bannerList = ref([])
  const getBanner = async () => {
    const res = await getBannerAPI({
      distributionSite: '2' // 投放位置：1-首页，2-分类页
    })
    console.log(res)
    bannerList.value = res.result
  }
  onMounted(() => getBanner())

  return { bannerList }
}
