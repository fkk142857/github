<script setup>
import { ref } from 'vue'

defineProps({
  imageList: {
    type: Array,
    default: () => []
  }
})

const activeIndex = ref(0)
</script>

<template>
  <div class="xtx-image-view">
    <!-- 主图 -->
    <div class="main-image">
      <img v-if="imageList[activeIndex]" :src="imageList[activeIndex]" alt="">
    </div>
    <!-- 缩略图列表 -->
    <ul class="thumbnail-list" v-if="imageList.length > 1">
      <li
        v-for="(img, index) in imageList"
        :key="img"
        :class="{ active: activeIndex === index }"
        @mouseenter="activeIndex = index"
      >
        <img :src="img" alt="">
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.xtx-image-view {
  .main-image {
    width: 480px;
    height: 480px;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .thumbnail-list {
    display: flex;
    margin-top: 10px;
    gap: 10px;
    li {
      width: 60px;
      height: 60px;
      border: 2px solid transparent;
      cursor: pointer;
      &.active {
        border-color: $xtxColor;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
}
</style>
