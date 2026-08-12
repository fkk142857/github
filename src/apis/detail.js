import request from '@/utils/http'

// 获取商品详情
export const getDetail = (id) => {
  return request({
    url: `/goods?id=${id}`
  })
}

// 获取热榜商品（24小时/周热榜）
export const getHotGoodsAPI = ({ id, type, limit = 3 }) => {
  return request({
    url: `/goods/hot`,
    params: { id, type, limit }
  })
}
