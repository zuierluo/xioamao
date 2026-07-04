# 小猫网站 🐱

中华田园猫主题网站，包含猫咪照片墙、中华猫品种介绍、猫咪冷知识。

## 技术栈

- **Astro** — 零 JS 默认的静态站点框架
- **React** — 照片墙和冷知识交互组件（Astro Islands）
- **Noto Sans SC** — 自托管中文字体（fontsource）
- **纯 CSS** — 设计系统全部使用 CSS 自定义属性

## 本地运行

```bash
npm install
npm run dev     # 开发服务器
npm run build   # 构建静态文件
npm run preview # 预览构建结果
```

## 部署

项目已配置 Vercel 一键部署：

```bash
npx vercel --prod
```

## 页面结构

- Hero — CSS-only 猫咪插画 + 欢迎语
- 猫咪照片墙 — 12 只中华田园猫 SVG 插画，带灯箱查看
- 中华猫品种 — 8 种中国本土猫品种介绍卡
- 猫咪冷知识 — 18 条中文猫知识，自动轮播

## 设计

- 暖色调猫主题配色（橘色 #FF8C42、珊瑚粉、暖米色）
- 响应式设计（桌面 / 平板 / 手机）
- 滚动渐现动画
