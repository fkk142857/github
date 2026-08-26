<script setup>
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeNew from './components/HomeNew.vue'
import HomeHot from './components/HomeHot.vue'
import HomeProduct from './components/HomeProduct.vue'

// 显式声明组件名:script setup 默认组件名是文件名(index),KeepAlive 的 include 匹配不上,
// 需要手动命名后才能被 :include="['Home']" 缓存
// 缓存首页:切走再回来不重新挂载、不发请求、秒开
defineOptions({ name: 'Home' })
</script>

<template>
  <div class="container home-container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <HomeProduct />
</template>

<style scoped lang='scss'>
// 作为 HomeBanner 绝对定位的基准容器
.home-container {
  position: relative;
}
</style>
