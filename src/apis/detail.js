import request from '@/utils/http'

// 获取商品详情
export function getDetail(id) {
  return request({
    url: `/goods?id=${id}`
  })
}
