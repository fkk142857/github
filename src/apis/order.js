import request from '@/utils/http'

// 获取当前用户的订单列表
export const getUserOrder = (params) => {
  return request({
    url: '/member/order',
    method: 'get',
    params
  })
}
