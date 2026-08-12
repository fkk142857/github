<script setup>
import { getHotAPI } from '@/apis/home'
import { onMounted, ref } from 'vue'

const props = defineProps({
  hotType: {
    type: Number,
    default: 1
  }
})

const titleMap = {
  1: '24小时热榜',
  2: '周热榜'
}

const hotList = ref([])
const getHotList = async () => {
  const res = await getHotAPI({
    type: props.hotType
  })
  hotList.value = res.result
}
onMounted(() => getHotList())
</script>

<template>
  <div class="detail-hot">
    <h3>{{ titleMap[hotType] || '热榜' }}</h3>
    <ul class="hot-list">
      <li v-for="item in hotList" :key="item.id">
        <RouterLink to="/">
          <img v-lazy="item.picture" alt="">
          <p class="name">{{ item.title }}</p>
          <p class="desc">{{ item.alt }}</p>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.detail-hot {
  h3 {
    font-size: 18px;
    color: #333;
    margin-bottom: 15px;
  }
  .hot-list {
    display: flex;
    flex-wrap: wrap;
    li {
      width: 50%;
      margin-bottom: 10px;
      a {
        display: flex;
        align-items: center;
        img {
          width: 100px;
          height: 100px;
          margin-right: 10px;
        }
        .name {
          font-size: 14px;
          color: #333;
        }
        .desc {
          font-size: 12px;
          color: #999;
        }
      }
    }
  }
}
</style>
