//封装购物车相关接口
import request from '@/utils/http'



//加入购物车
export const insertCartAPI = ({ skuId, count }) => {
  return request({
    url: '/member/cart',
    method: 'post',
    data: {
      skuId,
      count
    }
  })
}


//获取最新的购物车列表
export const findNewCartListAPI = () => {
  return request({
    url: '/member/cart',
    method: 'get'
  })
}

export const updateCartAPI = (skuId, data) => {
  return request({
    url: `/member/cart/${skuId}`,
    method: 'put',
    data
  })
}


//删除购物车
// ids 是数组(后端 BatchDeleteCartVo.ids 为 List，支持批量删除)
export const delCartAPI = (ids) => {
  return request({
    url: '/member/cart',
    method: 'delete',
    data: {
      ids
    }
  })
}
// 合并购物车

export const mergeCartApi = (data) => {
  return request({
    url: '/member/cart/merge',
    method: 'post',
    data
  })
}
