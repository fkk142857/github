import httpInstance from '@/utils/http.js'

// ================= 首页数据内存缓存 =================
// 首页 banner/新品/热推/商品数据变化频率低,且后端接口响应较慢。
// 同一会话内短时间内重复进入首页时直接返回缓存,避免反复请求后端。
const cacheMap = new Map()
// 缓存有效期:5 分钟
const CACHE_TTL = 5 * 60 * 1000
// 进行中的请求,相同 key 并发时只发一次请求,其余复用同一个 Promise
const inflightMap = new Map()

/**
 * 带缓存的请求封装
 * @param {string} key 缓存键
 * @param {() => Promise<any>} fetcher 实际发请求的函数
 */
const withCache = (key, fetcher) => {
  // 1. 命中缓存且未过期,直接返回缓存数据
  const hit = cacheMap.get(key)
  if (hit && Date.now() - hit.time < CACHE_TTL) {
    return Promise.resolve(hit.data)
  }
  // 2. 相同 key 的请求已在途中,复用同一个 Promise,避免重复发请求
  if (inflightMap.has(key)) {
    return inflightMap.get(key)
  }
  // 3. 发请求:成功后写缓存,无论成败都从进行中列表移除
  const p = fetcher()
    .then((data) => {
      cacheMap.set(key, { data, time: Date.now() })
      return data
    })
    .finally(() => inflightMap.delete(key))
  inflightMap.set(key, p)
  return p
}

//获取banner数据
export function getBannerAPI(params = {}) {
  const { distributionSite = '1' } = params
  return withCache(`banner-${distributionSite}`, () =>
    httpInstance({
      url: '/home/banner',
      params: {
        distributionSite
      }
    })
  )
}

/**
 * @description: 获取新鲜好物
 * @param {*}
 * @return {*}
 */
export const findNewAPI = () => {
  return withCache('home-new', () =>
    httpInstance({
      url: '/home/new'
    })
  )
}

/**
 * @description: 获取人气推荐
 * @param {*}
 * @return {*}
 */
export const getHotAPI = () => {
  return withCache('home-hot', () =>
    httpInstance({
      url: '/home/hot'
    })
  )
}

/**
 * @description: 获取所有商品模块
 * @param {*}
 * @return {*}
 */


export const getGoodsAPI = () => {
  return withCache('home-goods', () =>
    httpInstance({
      url: '/home/goods',
    })
  )
}
