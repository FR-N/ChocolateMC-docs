import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/',
  lang: 'zh-CN',
  title: 'ChocolateMC 文档',
  description: 'ChocolateMC 我的世界服务器 Wiki',
  srcDir: 'docs',
  // Cloudflare Pages 期望的产物路径（与 CF 控制台输出目录 .vitepress/dist 对齐）
  outDir: '.vitepress/dist',
  lastUpdated: false,

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '玩家指南', link: '/Guide' },
      { text: '客户端安装', link: '/guide_client' },
      { text: '服务条款', link: '/terms' },
      { text: '联系方式', link: '/联系方式' },
    ],

    sidebar: [
      {
        text: '入门指南',
        items: [
          { text: '首次进服指南', link: '/Guide' },
          { text: '客户端 / mod 安装指南', link: '/guide_client' },
        ],
      },
      {
        text: '服务器规则',
        items: [
          { text: '用户协议与服务条款', link: '/terms' },
          { text: '联系方式', link: '/联系方式' },
        ],
      },
    ],
  },
})
