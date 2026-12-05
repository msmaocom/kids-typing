<div align="center">

# 小练习家 (Kids Typing)

**专为儿童设计的趣味键盘打字练习应用，通过动画、音效与语音辅助轻松认识键盘。**

<p>
  <a href="./README.md">English</a> | <strong>中文</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

</div>

<p align="center">
  <img src="./docs/images/crocodile-mode.png" alt="小练习家 — 鳄鱼挑战模式" width="100%" />
  <br />
  <em>鳄鱼挑战（默认模式）—— 按下目标按键投喂鳄鱼、推进进化进度条，底部 98% 虚拟键盘实时高亮指引键位。</em>
</p>

---

## 核心特性

- **4 种趣味练习模式**
  - **鳄鱼挑战（默认模式）**：按对目标按键即可投喂张嘴鳄鱼，鳄鱼会随连击逐渐变大并推进进化进度条；每达成当前阶段目标（初始 10 次，每级递增 +10）即触发彩带庆祝，并在 5 种主题色（翠绿、琥珀、玫红、靛蓝、紫罗兰）之间进化切换，同时同步键盘高亮配色。按错时进度回退，连续错 3 次自动跳过换下一题。
  - **打地鼠**：可爱地鼠从 3D 地洞中探头并举起目标字母，敲击对应按键挥动大锤击打，并配有生动动画与趣味语音互动。
  - **随机练习**：专注单键识别训练，超大号展示大小写字母与“请按下”提示，键盘同步呼吸灯高亮，命中触发彩带特效，连续错 3 次自动跳过。
  - **自由练习**：自由敲击任意按键，大屏实时展示大小写字符并朗读按键名称，每累计输入 10 个字符触发彩带鼓励。
- **1800-Compact (98%) 紧凑虚拟机械键盘**：深色质感全键盘布局，完整包含主键盘区、导航分隔列以及基于 CSS Grid 的数字小键盘（支持跨行 `+` 和 `Enter` 键），支持按键按压动画与同步色系目标键呼吸灯提示。
- **零延迟音效与儿童语音朗读**：
  - **Web Audio API**：实时合成清脆按键音、上升式成功和弦与柔和错误提示音，无需加载外部音频文件。
  - **Web Speech API**：字母采用英语朗读（`en-US`），数字、符号及功能键采用中文朗读（`zh-CN`），并适当调高音调让发音更清晰有趣。
- **全局练习键位范围设置（`/settings`）**：支持按需切换 **全键盘**、**字母区（A~Z）**、**数字区（上方 0~9）**、**小键盘** 或 **标点符号**，配置自动持久化保存至 `localStorage` 并作用于全部练习模式。
- **每日打字统计**：实时计算打字速度（WPM）并按自然日持久化记录今日累计打字数。

---

## 网站效果图

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/whack-a-mole.png" alt="打地鼠模式" width="100%" />
      <br />
      <strong>打地鼠模式</strong>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/random-mode.png" alt="随机练习模式" width="100%" />
      <br />
      <strong>随机练习模式</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/free-mode.png" alt="自由练习模式" width="100%" />
      <br />
      <strong>自由练习模式</strong>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/settings.png" alt="全局练习设置" width="100%" />
      <br />
      <strong>全局练习设置（<code>/settings</code>）</strong>
    </td>
  </tr>
</table>

---

## 技术栈

| 分类 | 技术选型 |
| :--- | :--- |
| 框架 | [Next.js 16](https://nextjs.org/) (App Router) |
| 核心 | [React 19](https://react.dev/)、[TypeScript 5](https://www.typescriptlang.org/) |
| 样式 | [Tailwind CSS 4](https://tailwindcss.com/) |
| 动画 | [Framer Motion](https://www.framer.com/motion/) |
| 组件与图标 | [Radix UI](https://www.radix-ui.com/)、[Lucide React](https://lucide.dev/) |
| 音效与特效 | Web Audio API、Web Speech API、[Canvas Confetti](https://github.com/catdad/canvas-confetti) |

---

## 快速开始

### 环境要求

- Node.js 20+
- npm（或 pnpm / yarn）

### 本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/msmaocom/kids-typing.git
cd kids-typing

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

在桌面端浏览器打开 [http://localhost:3000](http://localhost:3000) 即可开始练习（建议使用 1024px 及以上宽度屏幕，完整展示 98% 虚拟键盘）。

### 常用命令

```bash
npm run dev     # 启动本地开发服务
npm run build   # 构建生产版本
npm run start   # 启动生产服务
npm run lint    # 运行 ESLint 代码检查
```

---

## 项目结构

```text
├── docs/
│   └── images/                     # README 展示用网站效果图
└── src/
    ├── app/
    │   ├── layout.tsx              # 根布局与全局 SettingsProvider
    │   ├── page.tsx                # 主练习界面与模式切换逻辑
    │   └── settings/
    │       └── page.tsx            # 全局练习键位范围设置页
    ├── components/
    │   ├── crocodile-challenge.tsx # 鳄鱼挑战游戏组件
    │   ├── whack-a-mole.tsx        # 打地鼠游戏组件
    │   ├── keyboard/
    │   │   └── keyboard-view.tsx   # 1800-Compact (98%) 虚拟键盘组件
    │   └── ui/                     # 基础 UI 组件
    ├── config/
    │   └── keyboard.ts             # 键盘布局与练习键位范围配置
    ├── hooks/
    │   └── use-typing-stats.ts     # 打字速度（WPM）与今日统计 Hook
    └── lib/
        ├── settings-context.tsx    # 练习配置持久化 Context
        └── utils.ts                # 样式合并工具函数
```
