<script setup>
import { ref, computed, watchEffect } from 'vue'

const props = defineProps({
  goods: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['change'])

// 选中的规格值: { 规格名: 规格值 }
const selectedSpecs = ref({})

// 初始化默认选中第一项
watchEffect(() => {
  if (props.goods.specs && !Object.keys(selectedSpecs.value).length) {
    props.goods.specs.forEach(spec => {
      if (spec.values && spec.values.length) {
        selectedSpecs.value[spec.name] = spec.values[0].name
      }
    })
  }
})

// 计算当前选中的 SKU
const currentSku = computed(() => {
  if (!props.goods.skus) return {}
  return props.goods.skus.find(sku => {
    if (!sku.specs) return false
    return sku.specs.every(spec => {
      return selectedSpecs.value[spec.name] === spec.valueName
    })
  }) || {}
})

// 规格值是否可选
const isDisabled = (specName, valName) => {
  if (!props.goods.skus) return false
  return !props.goods.skus.some(sku => {
    if (!sku.specs) return false
    return sku.specs.some(s => s.name === specName && s.valueName === valName)
  })
}

// 当选择变化时通知父组件
const handleSelect = (specName, valName) => {
  if (isDisabled(specName, valName)) return
  selectedSpecs.value[specName] = valName
  emit('change', {
    skuId: currentSku.value.skuId,
    price: currentSku.value.price,
    oldPrice: currentSku.value.oldPrice,
    inventory: currentSku.value.inventory,
    specsText: Object.values(selectedSpecs.value).join(' ')
  })
}
</script>

<template>
  <div class="xtx-sku">
    <dl v-for="spec in goods.specs" :key="spec.name">
      <dt>{{ spec.name }}</dt>
      <dd>
        <span
          v-for="val in spec.values"
          :key="val.name"
          :class="{
            active: selectedSpecs[spec.name] === val.name,
            disabled: !val.available
          }"
          @click="handleSelect(spec.name, val.name)"
        >
          <img v-if="val.picture" :src="val.picture" alt="">
          {{ val.name }}
        </span>
      </dd>
    </dl>
  </div>
</template>

<style scoped lang="scss">
.xtx-sku {
  dl {
    display: flex;
    align-items: flex-start;
    margin: 15px 0;
    dt {
      width: 50px;
      color: #999;
      line-height: 32px;
    }
    dd {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      span {
        display: inline-flex;
        align-items: center;
        padding: 4px 12px;
        border: 1px solid #e4e4e4;
        cursor: pointer;
        &.active {
          border-color: $xtxColor;
          color: $xtxColor;
        }
        &.disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        img {
          width: 24px;
          height: 24px;
          margin-right: 6px;
        }
      }
    }
  }
}
</style>
