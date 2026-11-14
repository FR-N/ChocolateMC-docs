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
      { text: '玩家指南', link: '/guide/入门/首次进服' },
      { text: '命令速查', link: '/guide/命令速查/' },
      { text: '服务条款', link: '/terms' },
      { text: '联系方式', link: '/联系方式' },
    ],

    sidebar: [
      {
        text: '玩家指南',
        items: [
          { text: '首次进服指南', link: '/guide/入门/首次进服' },
          { text: '账号与登录', link: '/guide/入门/账号与登录' },
          { text: '客户端安装', link: '/guide/入门/客户端安装' },
          { text: '服务器规则', link: '/guide/入门/服务器规则' },
          { text: 'TACZ 子服务器指南', link: '/TACZ/' },
        ],
      },
      {
        text: '玩法指南',
        items: [
          { text: '生存指南', link: '/guide/生存/生存指南' },
          { text: '建筑与创作', link: '/guide/建筑与创作/建筑与创作' },
          { text: '领地指南', link: '/guide/领地/领地指南' },
          { text: '商店与抽奖', link: '/guide/商店经济/商店与抽奖' },
          { text: '粘液科技', link: '/guide/科技/粘液科技' },
          { text: '世界与子服', link: '/guide/世界子服/世界与子服' },
          { text: '娱乐功能', link: '/guide/娱乐/娱乐功能' },
        ],
      },
      {
        text: '命令速查',
        items: [
          { text: '玩家命令全表', link: '/guide/命令速查/' },
        ],
      },
      {
        text: '其他',
        items: [
          { text: '用户协议与服务条款', link: '/terms' },
          { text: '联系方式', link: '/联系方式' },
        ],
      },
    ],
  },
})
