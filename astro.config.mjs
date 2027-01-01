// Astro 配置文件
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import md3Theme from 'starlight-theme-md3';
import starlightImageZoom from 'starlight-image-zoom';
import starlightAnnouncement from 'starlight-announcement';
import starlightAnnouncementZh from './src/plugins/starlight-announcement-zh';
import { readFileSync } from 'node:fs';

// 读取 Minecraft 命令语法文件
const mcfunctionGrammar = JSON.parse(
  readFileSync(new URL('./src/langs/mcfunction.tmLanguage.json', import.meta.url), 'utf8')
);
mcfunctionGrammar.name = 'mcfunction';

export default defineConfig({
  site: 'https://diamonds128.github.io',
  base: '/my-server-docs/',
  // 旧路由重定向
  redirects: {
    '/skinrestorer': '/skin',
  },
  // 插件暂不支持 Sätteri 处理器，改用 unified
  markdown: {
    processor: unified(),
  },
  integrations: [
    starlight({
      title: 'Diamond 服务器文档',
      lastUpdated: true,
      expressiveCode: {
        shiki: {
          langs: [mcfunctionGrammar],
          langAlias: {
            mc: 'mcfunction',
            minecraft: 'mcfunction',
          },
        },
      },
      logo: {
        src: './src/assets/logo.svg',
        alt: 'Diamond 服务器文档',
      },
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      sidebar: [
        {
          label: '基础',
          items: [
            { label: '欢迎', link: '/welcome' },
            { label: '开始', link: '/start' },
            { label: '服规', link: '/rules' },
            { label: '进入服务器', link: '/join' },
            { label: '基岩版', link: '/bedrock' },
            { label: '常见问题', link: '/faq' },
          ],
        },
        {
          label: '命令与权限（进阶）',
          collapsed: true,
          items: [
            { label: '权限配置', link: '/permissions' },
            { label: '皮肤配置', link: '/skin' },
            { label: '账号管理', link: '/account' },
            { label: '链接账号', link: '/link' },
            { label: '亲其他玩家一口', link: '/kiss' },
            { label: '查询记录', link: '/search' },
            { label: '术语', link: '/term' },
          ],
        },
        {
          label: '工具',
          collapsed: true,
          items: [
            { label: '物品数量转换器', link: '/tools/converter' },
            { label: '坐标转换器', link: '/tools/coordinate' },
          ],
        },
        {
          label: '历史',
          collapsed: true,
          items: [
            { label: '群聊历史', link: '/history/groups' },
            { label: '炸服事件', link: '/incident' },
          ],
        },
        {
          label: '个人页面',
          collapsed: true,
          items: [
            { label: 'diamonds128', link: '/players/diamonds128' },
            { label: 'wdnmd', link: '/players/wdnmd' },
          ],
        },
        {
          label: '其他',
          collapsed: true,
          items: [
            { label: '图库', link: '/gallery' },
            { label: '统计', link: '/stats' },
            { label: '存档', link: '/save' },
            { label: '服务端模组列表', link: '/mods' },
            { label: '炸服事件', link: '/incident' },
            { label: '许可证', link: '/license' },
          ],
        },
      ],
      customCss: [
        './src/styles/custom.css',
        './src/styles/accents.css',
      ],
      components: {
        Header: './src/components/Header.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Footer: './src/components/CustomFooter.astro',
        Head: './src/components/Head.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/diamonds128/my-server-docs/edit/main/',
      },
      social: [
        { icon: 'github', label: 'GitHub 仓库', href: 'https://github.com/diamonds128/my-server-docs' },
      ],
      head: [
        {
          tag: 'script',
          attrs: { 'data-accent-init': '' },
          content: `(()=>{try{var a=localStorage.getItem('starlight-accent')||'blue';document.documentElement.setAttribute('data-accent',a)}catch(e){}})();`,
        },
        // 复制提示脚本：全站加载，为代码块复制按钮与 [data-copy] 元素提供 MD3 Snackbar 提示。
        {
          tag: 'script',
          attrs: { src: '/my-server-docs/scripts/copy.js', defer: true },
        },
        // 浏览器环境检测与老旧设备提示
        {
          tag: 'script',
          attrs: { src: '/my-server-docs/scripts/browser-check.js', defer: true },
        },
        // 标准 favicon（多尺寸 ICO，兼容所有旧浏览器）
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/my-server-docs/favicon.ico',
            sizes: 'any',
          },
        },
        // 96x96 PNG（为不支持 ICO 的现代浏览器提供备选）
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/my-server-docs/favicon-96x96.png',
            type: 'image/png',
            sizes: '96x96',
          },
        },
        // Apple Touch Icon（iOS Safari 添加到主屏幕）
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            href: '/my-server-docs/apple-touch-icon.png',
            sizes: '180x180',
          },
        },
        // Web App Manifest（PWA 支持）
        {
          tag: 'link',
          attrs: {
            rel: 'manifest',
            href: '/my-server-docs/site.webmanifest',
          },
        },
        // OG 分享概览图
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://diamonds128.github.io/my-server-docs/og-cover.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '675' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://diamonds128.github.io/my-server-docs/og-cover.png' },
        },
        // 出于安全目的，全站禁止搜索引擎收录。
        // public/robots.txt 发布在 /my-server-docs/ 子路径下，而爬虫只读取域名根的
        // robots.txt（本项目为 GitHub Pages 共享根域 diamonds128.github.io，无法控制），
        // 因此子路径 robots.txt 实际不生效，必须依赖页面级 meta 才能真正禁索引。
        {
          tag: 'meta',
          attrs: { name: 'robots', content: 'noindex, nofollow, noarchive, nosnippet' },
        },
        {
          tag: 'meta',
          attrs: { name: 'googlebot', content: 'noindex, nofollow, noarchive, nosnippet' },
        },
        {
          tag: 'meta',
          attrs: { name: 'bingbot', content: 'noindex, nofollow, noarchive, nosnippet' },
        },
      ],
      plugins: [
        md3Theme({
          seed: '#005CBB',
          variant: 'tonalSpot',
          shape: 'large',
          density: 'comfortable',
        }),
        starlightImageZoom(),
        starlightAnnouncement({
          displayMode: 'stack',
          announcements: [
            {
              id: 'warning',
              content: '【突发事件】我们的微信分群遭到封禁',
              link: {
                text: '查看群聊历史',
                href: '/my-server-docs/history/groups/',
              },
              variant: 'danger',
              endDate: '2027-01-16',
            },
          ],
        }),
        starlightAnnouncementZh(),
      ],
    }),
  ],
});