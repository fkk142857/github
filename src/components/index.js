// ============================================
// 全局组件注册插件
// 作用：把 components 目录下的所有自定义组件，一次性注册为全局组件
// 这样在任何页面的 <template> 里都可以直接使用，无需单独 import
// 例如：<ImageView />  <XtxSku />
// ============================================

// 引入需要全局注册的组件
import ImageView from './ImageView/index.vue'
import Sku from './XtxSku/index.vue'

// 导出一个 Vue 插件对象
export const componentPlugin = {
  // Vue 插件必须有 install 方法
  // app 是 Vue 应用实例（在 main.js 里通过 app.use(componentPlugin) 传入）
  install(app) {
    // app.component(组件名, 组件)
    // 第一个参数：全局使用的组件名字（模板里写的标签名）
    // 第二个参数：对应的组件对象
    app.component('XtxImageView', ImageView) // 图片预览组件（大图 + 缩略图 + 放大镜）
    app.component('XtxSku', Sku)            // SKU 规格选择组件（规格按钮 + 禁用状态）
  }
}
