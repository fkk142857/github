//createRouter 创建路由实例
//createWebHistory 创建 history 模式的路由

import { createRouter, createWebHistory } from 'vue-router'

// 路由懒加载:页面组件改为动态 import,只有访问到对应路由时才加载该页面的 JS,
// 首屏只加载首页所需代码,减少首屏加载体积、加快响应
const Login = () => import('@/views/Login/index.vue')
const Layout = () => import('@/views/Layout/index.vue')
const Category = () => import('@/views/Category/index.vue')
const Home = () => import('@/views/Home/index.vue')
const SubCategory = () => import('@/views/SubCategory/index.vue')
const Detail = () => import('@/views/Detail/index.vue')
const CartList = () => import('@/views/CartList/index.vue')
const Checkout = () => import('@/views/Checkout/index.vue')
const Pay = () => import('@/views/Pay/index.vue')
const PayBack = () => import('@/views/Pay/PayBack.vue')
const Member = () => import('@/views/Member/index.vue')
const UserInfo = () => import('@/views/Member/components/UserInfo.vue')
const UserOrder = () => import('@/views/Member/components/UserOrder.vue')


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // path:路由路径,component:路由组件
    {
      path: '/login',
      component: Login
    },
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        },
        {
          path: 'category/sub/:id',
          component: SubCategory
        },
        {
          path: 'detail/:id',
          component: Detail
        }, {
          path: 'cartlist',
          component: CartList
        }, {
          path: 'checkout',
          component: Checkout
        }, {
          path: 'pay',
          component: Pay
        }, {
          path: 'paycallback',
          component: PayBack
        }, {
          path: 'member',
          component: Member,
          children: [
            {
              //重定向到默认子路由member/user
              path: '',
              redirect: '/member/user'
            },
            {
              path: 'user',
              component: UserInfo
            }, {
              path: 'order',
              component: UserOrder
            }
          ]
        },
      ],
    }
  ],
  // 路由跳转时，滚动条自动回到顶部
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
