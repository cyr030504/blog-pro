import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "我的博客",
  description: "一个由 VitePress 驱动的个人博客",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '技术文章', link: '/tech/' },
      { text: '笔面试题目', link: '/interview/' },
      { text: '平时随想', link: '/thoughts/' },
      { text: '个人介绍', link: '/about/' }
    ],
    sidebar: {
      '/tech/': [
        {
          text: '基础知识',
          items: [
            { text: 'HTML+CSS', link: '/tech/basic/HTML+CSS/' },
            { text: 'JavaScript', link: '/tech/basic/JavaScript/' },
            { text: 'Vue', link: '/tech/basic/Vue/' },
            { text: 'React', link: '/tech/basic/React/' },
            { text: '前端工程化', link: '/tech/basic/engineering/' }
          ]
        },
        {
          text: '技术进阶',
          items: [
            { text: '介绍', link: '/tech/advanced/' }
          ]
        },
        {
          text: '项目实战',
          items: [
            { text: '介绍', link: '/tech/project/' }
          ]
        }
      ],
      '/interview/': [
        {
          text: '简历',
          items: [
            { text: '介绍', link: '/interview/resume/' }
          ]
        },
        {
          text: '前端手撕题',
          items: [
            { text: '介绍', link: '/interview/handwriting/' }
          ]
        },
        {
          text: '前端八股文',
          items: [
            { text: '介绍', link: '/interview/eight-part-essay/' }
          ]
        },
        {
          text: '算法与数据结构',
          items: [
            { text: '介绍', link: '/interview/algorithm/' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  },
  vite: {
    // 如果需要，可以在这里添加 Vite 插件或配置
  }
})
