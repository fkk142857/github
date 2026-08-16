import request from '@/utils/http'

// 登录接口（POST /login，参数 { account, password }）
export const loginAPI = ({ account, password }) => {
  return request({
    url: '/login',
    method: 'post',
    data: {
      account,
      password
    }
  })
}
