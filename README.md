# YYC3-Immersive-Psychology-Experience — 沉浸式心理学研究提案体验

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Immersive-Psychology-Experience/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Immersive-Psychology-Experience/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested_with-Vitest_5.0.3-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-70%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

沉浸式心理学研究提案体验——以滚动叙事 + 交互选择呈现「年轻人情绪智力与自我概念关系」研究提案，含 Canvas 粒子动画、里程碑研究与测量工具展示，基于 React 19 + Vite 8（Figma Make 导出工程，原作 Farahin Khatik · M.A. Psychology），由 **YYC³ Team** · YYC³ (YanYuCloudCube™) 开发维护。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **10 章节沉浸叙事**：从 The Human Mind 到 The Final Thought 的滚动叙事章节（`chapters`），每章配专属色板与符号（`marks`/`colors`）
- **Canvas 粒子场**（`ParticleField`）：115 个火花粒子动画，支持「消散」效果——读取 `neural-profile.webp` 像素生成碎片并漂移
- **研究里程碑时间线**：1979 Rosenberg《Conceiving the Self》至 2007 Petrides 等人特质情绪智力定位等 6 项研究（`studies`）
- **研究目标**：测量情绪智力、测量自我概念、Pearson 相关分析、性别组间比较（`objectives`）
- **测量工具**：Schutte 自评情绪智力测验（SREIT, 1998）与 R. K. Saraswat 自我概念问卷（`instruments`）
- **交互选择**：章节内多选交互（`choice` 按钮，`aria-pressed` 状态）
- **无障碍与节能**：遵循 `prefers-reduced-motion`（粒子动画自动禁用）、SVG 图标 `aria-hidden`、播放/重置控制

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/App.tsx<br/>章节导航与叙事数据"]
    C --> D["ParticleField<br/>Canvas 粒子动画"]
    C --> E["章节内容<br/>studies / objectives / instruments"]
    C --> F["public/<br/>neural-profile.webp + proposal-plates/"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` / `src/main.tsx` | 应用入口，挂载至 `#root` |
| `src/App.tsx` | 全部实现：章节数据（`chapters`/`marks`/`colors`）、研究数据（`studies`/`objectives`/`instruments`）、粒子动画（`ParticleField`）、署名（`Credits`：Farahin Khatik，指导 Dr. S. U. Ahire，G. T. Patil College, Nandurbar）、交互选择按钮 |
| `public/neural-profile.webp` | 粒子消散效果的源图像（Canvas 像素采样） |
| `public/proposal-plates/` | 章节图版 SVG 素材（`PlateIcon` 加载） |

## 安全 / 隐私

- 无账号、付费、追踪或上传：叙事选择与进度留在浏览器内
- 全部内容为构建时静态资源，不含动态用户生成内容
- 动画遵循 `prefers-reduced-motion`，交互选择仅按纯文本渲染
- 安全漏洞请勿公开提交 issue，遵循 [SECURITY.md](SECURITY.md) 私下报告

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-immersive-psychology-experience/README.md) · [架构说明](./docs/yyc3-immersive-psychology-experience/yyc3-immersive-psychology-experience-架构说明.md) · [快速开始与构建测试](./docs/yyc3-immersive-psychology-experience/yyc3-immersive-psychology-experience-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-immersive-psychology-experience/yyc3-immersive-psychology-experience-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

## English

# YYC3-Immersive-Psychology-Experience — Immersive Psychology Research-Proposal Experience

> **_YYC³_**（YanYuCloudCube™ · Registered Trademark）
> _Words Initiate Quadrants, Language Serves as Core for Future_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

**English** | [中文](#中文)

An immersive scrollytelling experience presenting a research proposal on the relationship between emotional intelligence and self-concept among young adults, with Canvas particle animation, research milestones and instruments. Built with React 19 + Vite 8 (exported from Figma Make; original work by Farahin Khatik, M.A. Psychology). Developed and maintained by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **10 narrative chapters**: from The Human Mind to The Final Thought (`chapters`), each with its own palette and glyph (`marks`/`colors`)
- **Canvas particle field** (`ParticleField`): 115 spark particles with a "dissolve" effect sampling pixels from `neural-profile.webp`
- **Research milestones**: 6 studies from Rosenberg's *Conceiving the Self* (1979) to Petrides et al.'s trait EI location (2007) (`studies`)
- **Research objectives**: measure emotional intelligence, measure self-concept, Pearson correlation, gender-group comparison (`objectives`)
- **Instruments**: Schutte Self-Report Emotional Intelligence Test (SREIT, 1998) and R. K. Saraswat's Self-Concept Questionnaire (`instruments`)
- **Interactive choices**: in-chapter choice buttons (`choice`, `aria-pressed` states)
- **Accessibility**: honors `prefers-reduced-motion`, `aria-hidden` icons, play/reset controls

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/App.tsx<br/>chapter navigation & narrative data"]
    C --> D["ParticleField<br/>canvas particle animation"]
    C --> E["Chapter content<br/>studies / objectives / instruments"]
    C --> F["public/<br/>neural-profile.webp + proposal-plates/"]
```

See the Chinese section above for the module responsibility table.

## Security / Privacy

- No accounts, payments, tracking, or uploads: narrative choices and progress stay in the browser
- All content is static and ships with the build; no dynamic user-generated content
- Animations honor `prefers-reduced-motion`; interaction choices render as plain text only

## Documentation

| Document | Description |
| --- | --- |
| [中文](#中文) | Chinese README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
