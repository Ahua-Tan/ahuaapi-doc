import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'

const groups = [
  { dir: 'guide', text: '快速开始' },
  { dir: 'clients', text: '客户端接入' },
  { dir: 'api', text: 'API 参考' },
  { dir: 'support', text: '故障与售后' }
]

const sidebar = groups.map(({ dir, text }) => {
  const folder = new URL('../' + dir + '/', import.meta.url)
  const items = readdirSync(folder, { withFileTypes: true })
    .filter(file => file.isFile() && file.name.endsWith('.md'))
    .map(({ name }) => {
      const content = readFileSync(new URL(encodeURIComponent(name), folder), 'utf8')
      const slug = name.slice(0, -3)
      const title = content.match(/^# +(.+)$/m)?.[1].trim() || slug
      const order = Number(content.match(/^sidebarOrder: *(\d+) *\r?$/m)?.[1] ?? 999)
      return { text: title, link: '/' + dir + '/' + encodeURIComponent(slug), order }
    })
    .sort((a, b) => a.order - b.order || a.text.localeCompare(b.text, 'zh-CN'))
    .map(({ text, link }) => ({ text, link }))
  return { text, items }
})

export default defineConfig({
  lang: 'zh-CN',
  title: 'Ahua API 文档',
  description: 'Ahua API 统一中转站的客户端接入、API 调用和 VIP 售后指南。',
  base: '/ahuaapi-doc/',
  themeConfig: {
    nav: [
      { text: '接入指南', link: '/guide/quick-start' },
      { text: '模型广场', link: 'https://api.ahua.live/pricing' },
      { text: '返回站点', link: 'https://api.ahua.live/' }
    ],
    sidebar,
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '文档菜单',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: { noResultsText: '没有找到匹配的内容', resetButtonTitle: '清除搜索' }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/Ahua-Tan/newapi-doc/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    footer: { message: 'Ahua API 统一中转站' }
  }
})
