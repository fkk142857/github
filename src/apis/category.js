import request from '@/utils/http'
// import { id } from 'element-plus/es/locales.mjs'


export function getCategoryAPI(id) {
  return request({
    url: '/category',
    params: {
      id
    }
  })
}

// 获取分类筛选数据（面包屑）
export const getCategoryFilterAPI = (id) => {
  return request({
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}

// 获取分类商品列表
export const getSubCategoryAPI = (data) => {
  return request({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
}
