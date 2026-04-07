import { defineConfig } from "vitepress";
import { teekConfig } from "./teekConfig.mts";
import { defineTeekConfig } from "vitepress-theme-teek/config";




// VitePress 配置
// https://vitepress.dev/reference/site-config
export default defineConfig({
  extends: teekConfig, // 注册 Teek 主题配置
  title: "WSMCS Docs",
  description: "繁星之望 Minecraft 服务器文档",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
