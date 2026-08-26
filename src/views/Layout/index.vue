<script setup>

import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/categoryStore.js'
import { useCartStore } from '@/stores/cartStore'
import { useUserStore } from '@/stores/userStore'
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

// 触发获取导航列表的 action（store 内有缓存，只会请求一次）
const categoryStore = useCategoryStore()
categoryStore.getCategoryList()

const userStore = useUserStore()
const cartStore = useCartStore()

onMounted(() => {
  if (userStore.userInfo.token) cartStore.updateNewList()
})

</script>

<template>
  <LayoutNav />
  <LayoutHeader />
  <!-- keep-alive 缓存页面:只缓存 Home(低频变化),切走再回来不重新挂载/不发请求/秒开 -->
  <!-- 其他页面(详情/订单/支付等)数据变化频繁,不缓存,保持每次重新请求 -->
  <RouterView v-slot="{ Component }">
    <KeepAlive :include="['Home']">
      <component :is="Component" />
    </KeepAlive>
  </RouterView>
  <LayoutFooter />
  <LayoutFixed />
</template>
