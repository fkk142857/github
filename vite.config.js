import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
//element-plus按需引入
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      dts: 'src/auto-imports.d.ts',
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      dts: 'src/components.d.ts',
      resolvers: [
        //配置element-plus按需引入，importStyle: 'sass'表示使用sass样式
        ElementPlusResolver({ importStyle: 'sass' }),
      ],
    }),
  ],
  resolve: {
    // 实际上就是在vite.config.js中配置别名，@指向src目录
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自动注入全局 scss 变量(element 主题 + 小兔鲜全局变量)
        additionalData: (content, filename) => {
          // var.scss 自身不注入,避免循环引用
          if (filename.endsWith('var.scss')) return content
          return '@use "@/styles/element/common.scss" as *;@use "@/styles/var.scss" as *;' + content
        },
      }
    },
  },
  // 开发服务器代理:解决跨域(CORS)
  server: {
    proxy: {
      // 浏览器请求 /api/xxx → vite 转发到目标服务器 /xxx
      '/api': {
        target: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
