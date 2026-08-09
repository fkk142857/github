// 图片懒加载指令 v-lazy
// 用法：<img v-lazy="图片地址" alt="" />
// 原理：图片进入视口时才设置真实 src，避免一次性加载大量图片导致卡顿
const lazy = {
  mounted(el, binding) {
    // 保存真实图片地址
    const realSrc = binding.value
    // 进入视口时再加载真实图片
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.src = realSrc
          // 加载完成后停止观察，避免重复触发
          observer.disconnect()
        }
      })
    })
    observer.observe(el)
    // 保存 observer，组件卸载时销毁，防止内存泄漏
    el._lazyObserver = observer
  },
  unmounted(el) {
    if (el._lazyObserver) {
      el._lazyObserver.disconnect()
    }
  }
}

// 插件对象：install 时把 lazy 指令注册为 v-lazy
const lazyPlugin = {
  install(app) {
    app.directive('lazy', lazy)
  }
}

// 默认导出 + 具名导出，兼容 import lazyPlugin 和 import { lazyPlugin } 两种写法
export default lazyPlugin
export { lazyPlugin }
