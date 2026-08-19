// 封装结算 / 下单相关接口
import request from '@/utils/http'

// 获取结算信息（收货地址 + 商品明细 + 金额汇总）
export const getCheckInfoAPI = () => {
  return request({
    url: '/member/order/pre',
    method: 'get'
  })
}

// 创建订单
// data: { deliveryTimeType, payType, payChannel, buyerMessage, goods, addressId }
export const createOrderAPI = (data) => {
  return request({
    url: '/member/order',
    method: 'post',
    data
  })
}
