import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

//  引入初始化样式文件
import '@/styles/common.scss'

//  引入图片懒加载指令 v-lazy
import lazyPlugin from '@/directives'


import { getCategory } from '@/apis/testAPI'
getCategory().then(res => {
  console.log(res)
})
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(lazyPlugin)

app.mount('#app')
