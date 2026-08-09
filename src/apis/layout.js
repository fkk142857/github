import httpInstance from '@/utils/http'



export function getCategoryAPI() {
  return httpInstance({
    url: '/home/category/head',
  })
}

// 获取一级分类详情（按 id 查询）
export function getCategoryDetailAPI(id) {
  return httpInstance({
    url: `/category?id=${id}`,
  })
}
