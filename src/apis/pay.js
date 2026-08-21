// 封装支付相关接口
import request from '@/utils/http'

// 获取订单详情（用于支付页展示应付金额、倒计时等）
export const getOrderAPI = (id) => {
  return request({
    url: `/member/order/${id}`,
    method: 'get'
  })
}
