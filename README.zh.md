# 宋律 · Songgrid

> 宋代美学 × 瑞士国际主义 —— 给 **DeepSeek Harness** Web UI 的一套主题。

**中文** ｜ [English](README.md)

[![CI](https://github.com/Herbeeke/dsh-theme-songgrid/actions/workflows/ci.yml/badge.svg)](https://github.com/Herbeeke/dsh-theme-songgrid/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-theme-songgrid?style=flat-square&color=3A7284)](https://www.npmjs.com/package/dsh-theme-songgrid)
[![license](https://img.shields.io/badge/license-MIT-26221C?style=flat-square)](#license)
[![dsh-plugin](https://img.shields.io/badge/dsh--plugin-community%20topic-9A6B50?style=flat-square)](https://github.com/topics/dsh-plugin)
[![DSH](https://img.shields.io/badge/DSH-0.3.0--rc.5-7FB4C4?style=flat-square)](#兼容性)

---

| 宣纸 · 浅色 | 夜墨 · 深色 |
| --- | --- |
| ![宋律 · 宣纸](docs/xuanzhi.png) | ![宋律 · 夜墨](docs/yemo.png) |

> 两个变体的实机截图（侧栏是[定员八席](https://github.com/yefengliu1/dsh-agent-grid)看板）。*卡片区域已打码。*

## 为什么是「宋律」

宣纸的暖白、汝窑的天青、朱砂的警醒 —— 加上瑞士国际主义的尺度纪律：4pt 间距阶、2/4px 圆角、字号与行高严格对应。

不是把古风贴到界面上，而是**让传统色各自落在合适的功能位上**。

### 两个强调色，两个职责

整套主题里唯一一处"看起来像同一个角色、其实必须分开"的决策：

| 角色 | 色 | 对比度（宣纸底） | 落点 |
| --- | --- | ---: | --- |
| **功能色** · 汝窑天青 | `#3A7284` ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) | **4.91 : 1** ✓ AA | 按钮 · 焦点环 · 选中态 · 链接 |
| **编辑性强调** · 窑铜 | `#9A6B50` ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) | 4.19 : 1 | 引用块 · 标记 |

> 天青过 WCAG AA，能承担"能不能点、选没选中"；窑铜不过正文 AA，所以它只做"值不值得多看一眼"。
> 两者色相相隔 **174°**，几乎是对比色 —— 它们从来不是同一个角色的两个候选。

## 八套变体（四浅四深）

| 明暗 | 变体 | id | 气质 | 功能色 | 编辑性强调 | 画境 |
| --- | --- | --- | --- | --- | --- | --- |
| 浅色 | **宣纸** | `song-grid-xuanzhi` | 宣纸暖白 × 汝窑天青 × 朱砂 | `#3A7284` | `#9A6B50` | 青绿山水 |
| 浅色 | **竹素** | `song-grid-zhusu` | 青竹冷白 × 石绿竹青 | `#2D6F5A` | `#8E6843` | 淡青层峦 · 疏竹 |
| 浅色 | **藕荷** | `song-grid-ouhe` | 钧窑月白藕粉 × 暮岚紫 | `#6B4C7A` | `#A06055` | 藕岚平远 · 淡荷 |
| 浅色 | **绢帛** | `song-grid-juanbo` | 古绢暖杏 × 浅绛赭石 | `#8A4E2F` | `#3D6A78` | 浅绛赭山 · 飞雁 |
| 深色 | **夜墨** | `song-grid-yemo` | 冷蓝黑 × 提亮天青 | `#7FB4C4` | `#C9956E` | 远山孤舟明月 |
| 深色 | **松烟** | `song-grid-songyan` | 徽墨暖黑 × 琥珀灯火 | `#D4A359` | `#7EAAB5` | 秋山高阁 · 松影 |
| 深色 | **幽篁** | `song-grid-youhuang` | 墨竹深林 × 碧玉荧绿 | `#74BE9A` | `#C9A46E` | 碧月疏竹 · 萤火 |
| 深色 | **紫宸** | `song-grid-zichen` | 玄靛夜空 × 雪青月华 | `#B393D6` | `#D69B78` | 紫岭弦月 · 宫灯 |
| 跟随 | **跟随系统** | `system` | 随宿主深浅色自动切换 | — | — | — |

> 浅色与深色可分别记住各自选中的变体（`dsh-theme-songgrid.pair`），切换内置浅/深/跟随系统时会彻底卸载宋律层。

## 核心色板

### 浅色四境

| 变体 | 底色 `bg-base` | 表面 `layer-1` | 主文 `primary` | 功能色 `brand` | 编辑强调 | 侧栏 `sidebar-fill` |
| --- | --- | --- | --- | --- | --- | --- |
| **宣纸** | `#F7F5EF` | `#FBFAF6` | `#26221C` | `#3A7284` | `#9A6B50` | `rgba(242,239,231,0.66)` |
| **竹素** | `#F3F6F2` | `#F8FAF7` | `#1F2922` | `#2D6F5A` | `#8E6843` | `rgba(233,239,231,0.66)` |
| **藕荷** | `#F7F3F5` | `#FBF9FA` | `#2B2128` | `#6B4C7A` | `#A06055` | `rgba(239,232,236,0.66)` |
| **绢帛** | `#F6F0E4` | `#FAF6EE` | `#2A2218` | `#8A4E2F` | `#3D6A78` | `rgba(236,227,210,0.66)` |

### 深色四境

| 变体 | 底色 `bg-base` | 表面 `layer-1` | 主文 `primary` | 功能色 `brand` | 编辑强调 | 侧栏 `sidebar-fill` |
| --- | --- | --- | --- | --- | --- | --- |
| **夜墨** | `#10151A` | `#191F26` | `#E8E3D6` | `#7FB4C4` | `#C9956E` | `rgba(20,25,31,0.42)` |
| **松烟** | `#161411` | `#1F1C18` | `#ECE4D5` | `#D4A359` | `#7EAAB5` | `rgba(26,23,19,0.46)` |
| **幽篁** | `#0F1714` | `#16201C` | `#E4EAE2` | `#74BE9A` | `#C9A46E` | `rgba(17,26,22,0.44)` |
| **紫宸** | `#13111A` | `#1C1925` | `#EAE5EE` | `#B393D6` | `#D69B78` | `rgba(21,18,29,0.44)` |

## 色板

### 宣纸 · 浅色

| 角色 | 值 | |
| --- | --- | --- |
| 纸底 | `#F7F5EF` | ![](https://img.shields.io/badge/-%20-F7F5EF?style=flat-square) |
| 表面 +1 | `#FBFAF6` | ![](https://img.shields.io/badge/-%20-FBFAF6?style=flat-square) |
| 表面 +2 | `#F0EDE4` | ![](https://img.shields.io/badge/-%20-F0EDE4?style=flat-square) |
| 叠层 | `#E7E3D8` | ![](https://img.shields.io/badge/-%20-E7E3D8?style=flat-square) |
| 细线 | `#DDD8CB` | ![](https://img.shields.io/badge/-%20-DDD8CB?style=flat-square) |
| 主文 · 墨 | `#26221C` | ![](https://img.shields.io/badge/-%20-26221C?style=flat-square) |
| 次级文字 | `#5C554A` | ![](https://img.shields.io/badge/-%20-5C554A?style=flat-square) |
| 三级文字 | `#8B8478` | ![](https://img.shields.io/badge/-%20-8B8478?style=flat-square) |
| 品牌 / 功能 | `#3A7284` | ![](https://img.shields.io/badge/-%20-3A7284?style=flat-square) |
| 编辑性强调 | `#9A6B50` | ![](https://img.shields.io/badge/-%20-9A6B50?style=flat-square) |
| 成功 | `#4E7A5A` | ![](https://img.shields.io/badge/-%20-4E7A5A?style=flat-square) |
| 警告 | `#B0823A` | ![](https://img.shields.io/badge/-%20-B0823A?style=flat-square) |
| 朱砂 · 错误 | `#B5453C` | ![](https://img.shields.io/badge/-%20-B5453C?style=flat-square) |

### 夜墨 · 深色

| 角色 | 值 | |
| --- | --- | --- |
| 夜墨底 | `#10151A` | ![](https://img.shields.io/badge/-%20-10151A?style=flat-square) |
| 表面 +1 | `#191F26` | ![](https://img.shields.io/badge/-%20-191F26?style=flat-square) |
| 表面 +2 | `#1D242B` | ![](https://img.shields.io/badge/-%20-1D242B?style=flat-square) |
| 主文 | `#E8E3D6` | ![](https://img.shields.io/badge/-%20-E8E3D6?style=flat-square) |
| 次级文字 | `#A8A193` | ![](https://img.shields.io/badge/-%20-A8A193?style=flat-square) |
| 三级文字 | `#7A7468` | ![](https://img.shields.io/badge/-%20-7A7468?style=flat-square) |
| 品牌 / 功能 | `#7FB4C4` | ![](https://img.shields.io/badge/-%20-7FB4C4?style=flat-square) |
| 错误 | `#D07A70` | ![](https://img.shields.io/badge/-%20-D07A70?style=flat-square) |

> 深色地是**冷蓝黑**而不是暖黑 —— 它和天青是配套调过的，换暖黑等于整套深色重调一轮。

## 排版

- **中文**走宋体（`Noto Serif SC`），**拉丁**走无衬线 —— 两边各归各位，绝不混用
- 字号与行高成对定义，正文、次级、说明各一档
- 强调不靠加粗堆叠，靠**颜色角色**（见上文的天青 / 窑铜分工）

## 结构层

主题分三层，其中两层**与颜色正交** —— 以后调色，它们一行都不用改：

| 层 | 内容 | 含颜色 |
| --- | --- | :---: |
| `STRUCTURE_CSS` | 间距阶（4pt grid + 用途别名）· 圆角 2/4px · 行高 4 档 · 动效 5 时长 3 曲线 · 焦点环 · 图标尺寸 | 否 |
| `ICON_CSS` | 46 个 Lucide mask 图标，`currentColor` 自动跟随 | 否 |
| `SEMANTIC_CSS` | 强调角色分工（`--sg-accent-functional` / `--sg-accent-editorial`） | 是 |

## 安装

```bash
dsh plugin --profile web add dsh-theme-songgrid
```

装好后**刷新页面**，进入 **设置 → 通用 → 主题**，在浅色四境（宣纸 / 竹素 / 藕荷 / 绢帛）、深色四境（夜墨 / 松烟 / 幽篁 / 紫宸）或「跟随系统」中任选。选择会持久化在 `song-grid-theme` settings namespace 里（= 宿主插件条目的 id）。

> **入口决定能不能跨浏览器。** DSH 客户端只在页面 hostname 是 `localhost` / `::1` / `127.x` 时把设置写回宿主（`dsh-client-connection` 的 `isLoopbackHostname`）；用 `dsh.localhost`、内网域名或反向代理域名打开时，整份 settings 会降级成浏览器进程内的 `memory` —— 表现就是"选了主题，刷新又回去了"，而且**官方主题偏好、语言、通知设置也一样不落盘**。想让选择跨浏览器/跨机器记住，就用 `http://localhost:8080/`（或 `http://127.0.0.1:3080/?token=…`）打开；只想在本浏览器记住的话，用哪个入口都行（插件自己有一份 localStorage 镜像）。


## 桌面版渲染约束（踩过的四条坑）

背景层不是「写个 background-image」就完了。DSH Mac 桌面版（Electron，页面跑在 `dsh-app://app`）有四条硬约束，任何一条踩了都会表现成「背景不见了」或「窗口拖不动」：

1. **别用宿主 CSS Modules 的哈希类名**（`pI_x6G_frame` 这种）。哈希每个构建都不同，web 版能命中、桌面版永远命中不了。用本地名子串（`[class*="_frame"]`）。
2. **别给承载拖拽区的元素加 `background-attachment: fixed`**。它会把该元素提升成固定背景合成层，Chromium 下 `-webkit-app-region: drag` 随之失效。
3. **别往 `body` 里塞固定定位的元素当背景层**。宿主有 `body > :not(#root) { -webkit-app-region: no-drag }`，一个盖满视口的子元素会把顶部拖拽区整块减掉。
4. **画在 `<html>`（canvas）上也不行**：桌面版 `body` 是不透明底色，canvas 被它盖住；只让 `_frame` 透明还不够，窄窗口时布局列（`_centerCol`）自己也会画一层不透明底色。

现在的做法：**`body::before` 伪元素**（`position: fixed; z-index: -1; pointer-events: none; -webkit-app-region: auto`），同时把 `_frame` 及其直接子列做透明。伪元素不是元素，不产生 `no-drag` 矩形；负 z-index 画在 body 底色之上、内容之下，所以不依赖 body 透明。

另外两条与"看得见"有关的经验：

- 夜墨那张图是近黑底（`#0B0F14`）、月亮接近 253 —— 动态范围太大会让"看得见"和"文字 4.5:1"直接冲突。但**别用 `contrast()` 去压**：它把颜色一起压掉，月色和船灯（整幅画唯一的暖点）会褪成灰。改成 `filter: brightness(1.15) saturate(1.35)` + 一层墨色罩（`rgba(10,14,19,0.53~0.63)` 渐变）——罩子按比例压暗所有像素，层次与色相都保留。
- `background-size: cover` 在竖向窄窗里会把两侧（含月亮）裁掉，只剩中间一条黑。桌面版窗口常是窄的，改用 `100% 100%`。

## 兼容性

- 需要 **DSH ≥ 0.3.0-rc.1 < 0.4.0**（`@deepseek-ai/dsh`）。已验证：**0.3.0-rc.5（macOS 桌面版）**；旧版 0.2.x 请用 `0.1.9`
- 通过宿主 design token 覆盖实现，**不改宿主源码**、不写裸值
- 与 DeepSeek 官方无隶属关系（Not affiliated with DeepSeek）

### 移植笔记（0.1.5-rc.2 → 0.2.0-rc.2）

- `settingsScope` 被移除：主题偏好的 scope 现在是 `ctx.configForms.get("songgrid")`（快照仍是 `{ status, value }`）
- 构建产物 `lib/client.js` 必须按**包名**注册在 `__ModuleLoader__.load({ id })` 里 —— 任何改名后都要重建 bundle，否则启动会以 `duplicate factory registration` 中断

## 开发

```bash
# 本仓库结构
lib/index.js      host 半边：注册 songgrid settings namespace
lib/client.js     浏览器半边：主题 token + 三层 CSS + 主题选择器
assets/           青绿山水背景（celadon 宣纸 / ink-night 夜墨）
```

- **改结构层**：token 集中在 `:root`，加档位只动那一处；新样式按角色取 `var(--sg-gap-*)` / `var(--sg-radius-*)`，别写裸值
- **用图标**：`<span class="sg-icon sg-icon-check"></span>`，46 个字形见 `ICON_CSS`；尺寸用 `.sm` / `.lg` / `.xl` 或 `--sg-icon-size`
- **扩编辑性强调**：`SEMANTIC_CSS` 里已有 `--sg-accent-editorial`，加落点即可 —— 唯一要求是**不要落到交互控件上**，那是功能色的位

## License

MIT
