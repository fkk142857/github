//createRouter 创建路由实例
//createWebHistory 创建 history 模式的路由

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Category from '@/views/Category/index.vue'
import Home from '@/views/Home/index.vue'
import SubCategory from '@/views/SubCategory/index.vue'
import Detail from '@/views/Detail/index.vue'
import CartList from '@/views/CartList/index.vue'
import Checkout from '@/views/Checkout/index.vue'
import Pay from '@/views/Pay/index.vue'
import PayBack from '@/views/Pay/PayBack.vue'
import Member from '@/views/Member/index.vue'
import UserInfo from '@/views/Member/components/UserInfo.vue'
import UserOrder from '@/views/Member/components/UserOrder.vue'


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
