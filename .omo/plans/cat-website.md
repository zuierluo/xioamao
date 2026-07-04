# 小猫网站 - Work Plan

## TL;DR (For humans)

全中文、中华田园猫主题的现代静态网站。包含猫咪照片墙、中华猫品种介绍、猫咪冷知识。使用 **Astro** 构建，**Vercel** 一键部署。

**6 waves → ~11 tasks → ~4-6 hours**

---

## Tech Stack

| 项目 | 选择 | 原因 |
|------|------|------|
| 框架 | **Astro** | 零JS默认，图片优化，岛架构，Rust打包 |
| 交互 | **React islands** (仅Gallery/Facts) | 仅需要交互的地方用 |
| 中文字体 | **Noto Sans SC** (fontsource自托管) | Google Fonts国内不可用，自托管保证加载 |
| 图片占位 | **本地SVG/渐变背景** | Unsplash被墙，自生成可爱占位图 |
| 猫数据 | **本地 hardcoded data** (6-8中华品种) | 国内访问 The Cat API 慢且不稳定，直接内置数据 |
| 部署 | **Vercel** | 国内可访问，一键部署 |
| CSS方案 | **纯CSS + CSS变量** | 无额外依赖，轻量 |

## 页面结构 (单页)

```
Header (固定导航)
├── Hero (CSS猫咪插画 + "欢迎来到小猫网站" + 滚动按钮)
├── 猫咪照片墙 (瀑布流网格, 12张猫咪图片, 灯箱查看)
├── 中华猫品种 (6-8种中华猫介绍卡)
├── 猫咪冷知识 (自动轮播, 5秒切换)
└── Footer (版权 + 社交链接)
```

## 中华猫品种清单

| 品种 | 特点 |
|------|------|
| 狸花猫 (Dragon Li) | 中国唯一CFA认证品种，棕色虎斑纹，健壮聪明 |
| 橘猫 (Orange Tabby) | 中国最受欢迎的田园猫，十橘九公 |
| 奶牛猫 (Cow Cat) | 黑白双色，性格活泼搞笑 |
| 三花猫 (Calico) | 黑/橘/白三色，几乎全是母猫 |
| 玄猫 (Black Cat) | 通体乌黑，古代被视为吉祥之物 |
| 狮子猫 (Chinese Lion Cat) | 长毛，临清狮子猫最有名 |
| 四川简州猫 (Sichuan Jianzhou Cat) | 四川名猫，耳朵特异 |
| 山东狮子猫 (Shandong Lion Cat) | 山东临清，鸳鸯眼白猫 |

## 设计系统

**色彩** (暖色调，猫主题):
```
--color-primary: #FF8C42       /* 暖橘色 (橘猫) */
--color-primary-light: #FFB380 /* 浅桃色 */
--color-secondary: #E8927C     /* 珊瑚粉 */
--color-accent: #A67C52        /* 棕色 */
--color-bg: #FFF8F0            /* 暖米色 */
--color-bg-card: #FFFFFF
--color-text: #3D2C2C          /* 深棕 */
--color-text-light: #7A6565
--color-border: #F0E0D0
```

**字体**: Noto Sans SC (思源黑体) — 干净现代的中文字体
**间距**: 8px 基数 /* 4, 8, 12, 16, 24, 32, 48, 64 */

## 依赖与并行

```
Wave 1: [项目脚手架] → Wave 2: [设计系统]
  → Wave 3: [布局, Hero, 照片墙, 品种, 冷知识] (并行)
  → Wave 4: [页面组装]
  → Wave 5: [响应式优化, 无障碍/性能审计] (并行)
  → Wave 6: [最终QA + 部署]
```

---

## Todo List

### Wave 1: 项目脚手架
- [ ] **Task 1: 初始化 Astro 项目**
  - `npm create astro@latest` 创建项目
  - 创建目录结构: `src/{components,layouts,pages,styles,data}`
  - 配置 `astro.config.mjs` (开启图片优化)
  - 安装 fontsource/noto-sans-sc
  - 验证 `npm run dev` 正常运行
  - Category: `quick`, Depends: None

### Wave 2: 设计系统
- [ ] **Task 2: 全局 CSS + 设计 Token**
  - `src/styles/global.css`: CSS reset, 变量, 基础样式
  - `src/styles/animations.css`: 关键帧动画
  - Fontsource 自托管 Noto Sans SC
  - 移动端 viewport 适配
  - Category: `unspecified-low` + [`frontend`], Depends: Task 1

### Wave 3: 组件构建 (PARALLEL)
- [ ] **Task 3: 布局组件**
  - `BaseLayout.astro`: HTML shell, meta(title/description 中文), CSS引入
  - `Header.astro`: 固定导航, 猫爪logo, 中文菜单(猫咪照片/中华猫品种/猫咪冷知识), 移动端汉堡菜单
  - `Footer.astro`: 中文版权信息
  - Category: `visual-engineering` + [`frontend`], Depends: Task 2

- [ ] **Task 4: Hero 区**
  - CSS-only 猫咪脸插画(耳朵/眼睛/胡须用CSS shape + border)
  - 耳朵微动画
  - 中文标题: "欢迎来到小猫网站"
  - 副标题: 每日吸猫，快乐加倍
  - CTA按钮: "开始吸猫" → 滚动到照片墙
  - Category: `visual-engineering` + [`frontend`], Depends: Task 3

- [ ] **Task 5: 猫咪照片墙**
  - React island: 瀑布流 CSS Grid 布局
  - 12+张猫咪图片 (本地内置可爱猫咪占位SVG)
  - 加载骨架屏
  - 点击灯箱查看大图
  - 响应式: 3列 → 2列 → 1列
  - Category: `unspecified-high` + [`frontend`, `programming`], Depends: Tasks 2,3

- [ ] **Task 6: 中华猫品种区**
  - `src/data/breeds.ts`: 8种中华猫数据(中文名, 英文名, 产地, 性格, 描述, 特征)
  - 卡片网格: 图片, 中文名, 产地, 性格标签, 描述
  - CSS Grid 3→2→1 响应式
  - Hover 上浮效果
  - Category: `visual-engineering` + [`frontend`], Depends: Tasks 2,3

- [ ] **Task 7: 猫咪冷知识**
  - React island: 猫知识卡片
  - 10+条内置中文猫知识 (`src/data/facts.ts`)
  - 自动轮播 5秒, 渐隐过渡
  - 手动 上一条/下一条 按钮
  - Category: `quick` + [`frontend`], Depends: Tasks 2,3

### Wave 4: 组装
- [ ] **Task 8: 主页组装**
  - `src/pages/index.astro`: 按序组装所有组件
  - 导航锚点联动 (`scroll-behavior: smooth`)
  - Category: `quick` + [`frontend`], Depends: Tasks 3-7

### Wave 5: 优化 (PARALLEL)
- [ ] **Task 9: 响应式 + 动效**
  - 滚动渐现动画 (IntersectionObserver)
  - 移动端汉堡菜单展开/收起
  - 按钮/卡片 hover 微交互
  - 所有断点适配 (1440/768/375)
  - Category: `visual-engineering` + [`frontend`, `visual-qa`], Depends: Task 8

- [ ] **Task 10: 无障碍 + 性能审计**
  - Lighthouse 审计
  - 图片 alt 文本, ARIA 标签, 键盘导航, 颜色对比度
  - 图片懒加载
  - Category: `deep` + [`frontend`, `playwright`], Depends: Task 9

### Wave 6: 最终QA + 部署
- [ ] **Task 11: 最终QA + Vercel部署 + Git**
  - 全功能端到端QA
  - `vercel.json` 配置
  - README.md (中文)
  - Git初始化 + commit
  - Category: `unspecified-high` + [`frontend`, `git-master`, `visual-qa`], Depends: Task 10

## 验证场景

| # | 场景 | 预期结果 |
|---|------|----------|
| 1 | 桌面端访问首页 | Hero/照片墙/品种/冷知识 所有区块完整渲染 |
| 2 | 点击导航链接 | 平滑滚动到对应区块 |
| 3 | 点击照片墙图片 | 灯箱打开, 显示大图 |
| 4 | 手机宽度 (375px) | 布局适配, 汉堡菜单出现 |
| 5 | Tab 键盘导航 | 所有交互元素可聚焦 |
| 6 | Lighthouse | Performance ≥ 90, Accessibility ≥ 95 |

## 数据策略

全部数据**本地内置**，无外部API依赖，国内访问极速：

| 数据 | 来源 |
|------|------|
| 猫咪图片 | 本地SVG占位图 + CSS渐变可爱风格 |
| 中华猫品种 | `src/data/breeds.ts` (8种, 中文) |
| 猫咪冷知识 | `src/data/facts.ts` (10+条, 中文) |
