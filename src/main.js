import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

//  引入初始化样式文件
import '@/styles/common.scss'

//  引入图片懒加载指令 v-lazy
import lazyPlugin from '@/directives'


const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(lazyPlugin)

app.mount('#app')
//定义全局指令
app.directive('img-lazy', {
  mounted(el, binding) {
    // 1.创建一个观察对象，来观察当前的图片元素
    //el:当前指令绑定的元素
    //binding:指令对象，里面有很多属性，value就是指令的值
    const observer = new IntersectionObserver(
      el,
      ([{ isIntersecting }]) => {
        // console.log('isIntersecting', isIntersecting)
        if (isIntersecting) {
          // 2.当图片进入视口区域，就将指令的值设置给el的src属性
          el.src = binding.value
        }
      },
    )
    // 3.让观察对象去观察当前的图片元素
    observer.observe(el)
  }
})
