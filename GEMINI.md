# Kids Typing (小练习家) - 开发规范与技术文档

本项目是一款专为儿童设计的趣味打字练习应用。本文档旨在定义项目的编码规范、架构逻辑及技术标准，以确保代码的高质量和可维护性。

## 1. 技术栈 (Tech Stack)

- **框架**: [Next.js](https://nextjs.org/) (App Router)
- **核心**: React 19, TypeScript
- **样式**: Tailwind CSS 4
- **动画**: Framer Motion
- **图标**: Lucide React
- **交互**: Canvas Confetti (喷射特效), Web Speech API (语音合成)

## 2. 目录结构 (Project Structure)

```text
src/
├── app/                # 路由与页面 (Next.js App Router)
├── components/         # 业务组件
│   ├── keyboard/       # 键盘渲染组件
│   └── ui/             # 基础 UI 组件 (Shadcn UI 风格)
├── config/             # 静态配置 (如键盘布局配置)
├── hooks/              # 自定义 React Hooks
├── lib/                # 工具函数
└── types/              # TypeScript 类型定义
```

## 3. 编码规范 (Coding Standards)

### 3.1 核心原则
- **函数式组件**: 统一使用 `const` 声明的函数式组件。
- **TypeScript**: 严格类型定义，避免使用 `any`。所有配置项（如键盘 KeyInfo）应有明确的 Interface 定义。
- **原子化 CSS**: 优先使用 Tailwind CSS 类名。复杂的动态计算可结合 CSS 变量或 `style` 属性。
- **Responsive**: 必须确保键盘组件在桌面端（1024px及以上）的完美展示。

### 3.2 命名规范
- **文件**: 组件文件使用 `kebab-case`（如 `keyboard-view.tsx`）。
- **组件**: 使用 `PascalCase`（如 `StatCard`）。
- **变量/函数**: 使用 `camelCase`（如 `playSuccessSound`）。

### 3.3 状态管理
- 使用 `useState` 处理本地 UI 状态（如 `activeKey`）。
- 使用自定义 Hooks (如 `useTypingStats`) 封装业务逻辑，保持页面组件简洁。

## 4. 业务逻辑规范

### 4.1 键盘布局 (Keyboard Layout)
- 采用 **1800-Compact (98%)** 紧凑布局。
- 键盘配置维护在 `src/config/keyboard.ts` 中，严禁在页面代码中硬编码键位数据。
- 数字小键盘 (Numpad) 必须使用 **Grid 布局**，以支持复杂的跨行按键（如 + 和 Enter）。

### 4.2 交互与音效
- **音效**: 必须使用 Web Audio API (AudioContext) 生成声音，确保交互的即时性，避免加载外部音频文件的延迟。
- **语音**: 针对儿童练习模式，应优先选择清晰的 **男声** 进行朗读，音调应适当调高以增加趣味性。
- **特效**: 关键成功节点（如完成 10 次输入或正确命中目标）必须触发 `confetti` 特效。

## 5. 模式设计规范 (Practice Modes)

目前支持以下模式：
1.  **自由练习 (Free Mode)**: 实时响应用户输入，朗读对应字符。
2.  **随机练习 (Random Mode)**: 
    - 随机从 A~Z 中抽取目标（80% 几率字母，20% 几率符号）。
    - 目标按键在虚拟键盘上必须有高亮和呼吸动画。
    - 错误输入需触发视觉（晃动）与听觉（警示音）双重反馈。

## 6. Git 规范 (Git Standards)

### 6.1 提交规范 (Commit Convention)
- 提交信息应遵循约定式提交（Conventional Commits）：
  - `feat`: 新功能
  - `fix`: 修复 Bug
  - `docs`: 文档更新
  - `style`: 样式调整（不影响逻辑）
  - `refactor`: 代码重构
  - `perf`: 性能优化
  - `chore`: 构建过程或辅助工具的变动
- 示例: `feat: 实现随机练习模式的音效反馈`

### 6.2 版本管理 (Versioning)
- **提交频率**: 每次功能变动或 Bug 修复完成后，必须立即提交一个版本并打上对应的 Git Tag。
- **语义化版本 (SemVer)**: 采用 `MAJOR.MINOR.PATCH` 格式，每次发布版本号需依照规则递增（通常为 PATCH +1）。
  - `MAJOR`: 不兼容的重大变动。
  - `MINOR`: 向后兼容的功能性新增。
  - `PATCH`: 向后兼容的修补和微调。
- **Git Tag**: 每次版本发布必须使用 `git tag` 进行版本标记，例如: `git tag -a v0.1.2 -m "release description"`。

### 6.3 分支策略 (Branch Strategy)
- `main`: 主分支，保持随时可发布状态。
- `feature/*`: 新功能开发分支。
- `bugfix/*`: 紧急修复分支。

---
*Created by Gemini for Kids Typing Project*
