import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import robotsTxt from 'astro-robots-txt'
import expressiveCode from 'astro-expressive-code'
import { remarkPlugins, rehypePlugins } from './plugins'
import { SITE } from './src/config'

export default defineConfig({
  site: SITE.website,
  redirects: {
    '/2021/08/25/9.一些不常用却很有用的NPM的命令/': '/posts/npm-commands/',
    '/2021/08/12/8-BFC-IFC/': '/posts/bfc-ifc/',
    '/2021/08/11/7.你不知道的CSS权重/': '/posts/css-specificity/',
    '/2021/05/10/6.you-get+FFMpeg提取视频BGM/': '/posts/video-bgm/',
    '/2021/05/09/5-chrome标签脚本/': '/posts/chrome-bookmarklets/',
    '/2021/04/14/3.探究数组方法的使用技巧/': '/posts/array-methods/',
    '/2021/04/01/2.事件冒泡和事件捕获/': '/posts/event-propagation/',
    '/2021/03/30/1.关于防抖和节流/': '/posts/debounce-throttle/',
    '/2021/03/30/0.元素居中挑战/': '/posts/css-centering/',
  },
  base: SITE.base,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 1500,
    },
  },
  markdown: {
    syntaxHighlight: false,
    remarkPlugins,
    rehypePlugins,
  },
  integrations: [expressiveCode(), mdx(), react(), sitemap(), robotsTxt()],
})
