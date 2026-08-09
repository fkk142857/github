<script setup>
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeNew from './components/HomeNew.vue'
import HomeHot from './components/HomeHot.vue'
import HomeProduct from './components/HomeProduct.vue'
import HomePanel from './components/HomePanel.vue'
</script>

<template>
  <div class="container home-container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <HomeProduct />
  <!-- 测试面板组件 -->
  <HomePanel title="新鲜好物" sub-Title="新鲜好物，好多商品">
    <div>

    </div>
  </HomePanel>
  <HomePanel title="人气推荐" sub-Title="人气推荐，好多商品">
     <div>

    </div>
  </HomePanel>
</template>

<style scoped lang='scss'>
// 作为 HomeBanner 绝对定位的基准容器
.home-container {
  position: relative;
}
</style>
