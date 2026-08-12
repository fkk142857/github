import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

//  引入初始化样式文件
import '@/styles/common.scss'

// 引入懒加载指令插件并且注册
import { lazyPlugin } from '@/directives/index.js'

// 全局组件
import XtxImageView from '@/components/XtxImageView.vue'
import XtxSku from '@/components/XtxSku.vue'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(lazyPlugin) // 注册懒加载指令插件
app.component('XtxImageView', XtxImageView)
app.component('XtxSku', XtxSku)

app.mount('#app')
//定义全局指令
