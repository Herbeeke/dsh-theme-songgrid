/**
 * 宋律 Songgrid 主题插件 —— browser face。
 * 结构对齐官方 @dshthemes/ui 的 lib/client.js：
 *   window.__ModuleLoader__.load + exports.apply/inject；
 *   ctx.theme.register() 注册主题 + settings.general.item slot 挂载主题选择器。
 */
window.__ModuleLoader__.load({
	id: "dsh-theme-songgrid",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");

		// ---- 主题定义 -------------------------------------------------------
		// 「宋律·宣纸」浅色：宣纸暖白 × 汝窑天青 × 朱砂
		const light = Object.freeze({
			id: "song-grid-xuanzhi",
			colorScheme: "light",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#F7F5EF",
				"--dsw-alias-bg-layer-1": "#FBFAF6",
				"--dsw-alias-bg-layer-2": "#F0EDE4",
				"--dsw-alias-bg-layer-3": "#E7E3D8",
				"--dsw-alias-bg-overlay": "#DDD8CB",
				"--dsw-alias-label-primary": "#26221C",
				"--dsw-alias-label-secondary": "#5C554A",
				// 宣纸的 tertiary 从 #8B8478（3.35:1）提到 #6A6558（约 5.0:1，宣纸底上）。
				// 宿主把消息正文/工具/时间戳/占位符都画在 tertiary 上，3.35:1 对 13px 正文偏低
				// （宿主自己的浅色 tertiary 也只有 3.49:1，但没必要跟着一起将就）。
				// 为什么不是更浅的 #736E60：山水透过字床之后，最差一处只剩 4.1:1。
				// **提高可读性靠加深字色，不靠把画洗淡** —— 曾经把 scrim 压到 0.72 去凑 4.5，
				// 结果是「背景整个没了」，那是拿设计换指标。
				"--dsw-alias-label-tertiary": "#6A6558",
				"--dsw-alias-brand-primary": "#3A7284",
				"--dsw-alias-state-business-primary": "#3A7284",
				"--dsw-alias-state-success-primary": "#4E7A5A",
				"--dsw-alias-state-warn-primary": "#B0823A",
				"--dsw-alias-state-error-primary": "#B5453C",
				"--dsw-alias-border-l1": "rgba(38, 34, 28, 0.06)",
				"--dsw-alias-border-l2": "rgba(38, 34, 28, 0.12)",
				"--dsw-alias-interactive-bg-hover": "rgba(38, 34, 28, 0.06)",
				"--dsw-alias-interactive-bg-active": "rgba(38, 34, 28, 0.12)",
				"--dsw-alias-button-primary-fill": "#26221C",
				"--dsw-alias-button-primary-hover": "#3D3830",
				"--dsw-alias-markdown-code-block": "#F2EFE7",
				"--dsw-alias-markdown-code-block-banner": "#F2EFE7",
				"--dsw-alias-markdown-inline-code": "#F0EDE4",
				"--dsw-alias-markdown-tag": "#E7E3D8",
				"--dsw-alias-scrollbar-bg-l1": "#E7E3D8",
				"--dsw-alias-scrollbar-hover-l1": "#DDD8CB",
				"--dsw-alias-tooltip-bg": "#26221C",
				"--dsw-specific-bubble": "#E8F0F2",
				"--dsw-specific-bubble-highlight": "#D9E8EC",
				"--dsw-specific-sidebar-fill": "rgba(242, 239, 231, 0.66)",
				"--dsw-specific-sidebar-nav-item-active": "#E7E3D8",
				"--dsw-alias-bg-mask-1": "rgba(38, 34, 28, 0.24)",
				"--dsw-alias-bg-mask-2": "rgba(38, 34, 28, 0.12)",
				"--dsw-alias-bg-mask-3": "rgba(38, 34, 28, 0.48)",
				"--dsw-alias-bg-module-platform": "#FBFAF6",
				"--dsw-alias-bg-multi-select": "#F0EDE4",
				"--dsw-alias-bg-skeleton": "rgba(38, 34, 28, 0.08)",
				"--dsw-alias-border-l3": "rgba(38, 34, 28, 0.18)",
				"--dsw-alias-border-l4": "rgba(38, 34, 28, 0.24)",
				"--dsw-alias-border-inverted": "rgba(38, 34, 28, 0)",
				"--dsw-alias-button-info-fill": "#3A7284",
				"--dsw-alias-button-info-hover": "#327084",
				"--dsw-alias-button-elevated-fill": "#FBFAF6",
				"--dsw-alias-button-floating-fill": "#FBFAF6",
				"--dsw-alias-button-floating-hover": "#F0EDE4",
				"--dsw-alias-interactive-bg-hover-solid": "#F0EDE4",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(181, 69, 60, 0.08)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(58, 114, 132, 0.12)",
				"--dsw-alias-label-caption": "#736E60",
				"--dsw-alias-label-primary-inverted": "#FBFAF6",
				"--dsw-alias-label-primary-dimmed": "#26221C",
				"--dsw-alias-label-dimmed": "#E7E3D8",
				"--dsw-alias-markdown-citation": "#F0EDE4",
				"--dsw-alias-markdown-code-segment-selected": "#FBFAF6",
				"--dsw-alias-markdown-code-segment-unselected": "#F0EDE4",
				"--dsw-alias-markdown-placeholder": "#E7E3D8",
				"--dsw-alias-scrollbar-bg-l2": "#E7E3D8",
				"--dsw-alias-scrollbar-hover-l2": "#DDD8CB",
				"--dsw-alias-state-success-secondary": "#6C9A7A",
				"--dsw-alias-state-warn-secondary": "#C49A5C",
				"--dsw-alias-state-error-secondary": "#C96A62",
				"--dsw-alias-state-success-tertiary": "#E9F0EA",
				"--dsw-alias-state-warn-tertiary": "#F4EEE0",
				"--dsw-alias-state-business-tertiary": "#E8F0F2",
				"--dsw-alias-toast-bg": "#3D3830",
				"--dsw-specific-input-major": "#FBFAF6",
				"--dsw-specific-login-input": "#F2EFE7",
				"--dsw-specific-menu": "#FBFAF6",
				"--dsw-specific-selector": "#F2EFE7",
				"--dsw-specific-sidebar-nav-item-hover": "#F0EDE4",
				"--dsw-specific-tip": "#E8F0F2"
			})
		});

		// 「宋律·夜墨」深色：玄墨暖黑 × 浅天青 × 朱砂
		const dark = Object.freeze({
			id: "song-grid-yemo",
			colorScheme: "dark",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#10151A",
				"--dsw-alias-bg-layer-1": "#191F26",
				"--dsw-alias-bg-layer-2": "#1D242B",
				"--dsw-alias-bg-layer-3": "#232B33",
				"--dsw-alias-bg-overlay": "#2C353E",
				"--dsw-alias-label-primary": "#E8E3D6",
				// 三级文字亮度对齐宿主深色的梯子（宿主：primary ≈17:1 / secondary 12.5:1 /
				// tertiary 8.6:1，见 --dsw-static-neutral-bluish-* 在深色下的取档）。
				// 原来 secondary #A8A193 / tertiary #7A7468 各暗了两档，tertiary 只有 4.0:1，
				// 而宿主把「消息正文、工具调用、时间戳、占位符」都画在 tertiary 上 ——
				// 整屏文字因此发暗（用户：「文字颜色有点太暗」）。
				"--dsw-alias-label-secondary": "#CFC8B8",
				"--dsw-alias-label-tertiary": "#B0A897",
				"--dsw-alias-brand-primary": "#7FB4C4",
				"--dsw-alias-state-business-primary": "#7FB4C4",
				"--dsw-alias-state-success-primary": "#8FB99B",
				"--dsw-alias-state-warn-primary": "#D2A85F",
				"--dsw-alias-state-error-primary": "#D07A70",
				"--dsw-alias-border-l1": "rgba(232, 227, 214, 0.08)",
				"--dsw-alias-border-l2": "rgba(232, 227, 214, 0.14)",
				"--dsw-alias-interactive-bg-hover": "rgba(232, 227, 214, 0.07)",
				"--dsw-alias-interactive-bg-active": "rgba(232, 227, 214, 0.12)",
				"--dsw-alias-button-primary-fill": "#E8E3D6",
				"--dsw-alias-button-primary-hover": "#D8D2C3",
				"--dsw-alias-markdown-code-block": "#191F26",
				"--dsw-alias-markdown-code-block-banner": "#191F26",
				"--dsw-alias-markdown-inline-code": "#1D242B",
				"--dsw-alias-markdown-tag": "#1D242B",
				"--dsw-alias-scrollbar-bg-l1": "#2C353E",
				"--dsw-alias-scrollbar-hover-l1": "#3A444E",
				"--dsw-alias-tooltip-bg": "#2C353E",
				"--dsw-specific-bubble": "#24343A",
				"--dsw-specific-bubble-highlight": "#2C4047",
				"--dsw-specific-sidebar-fill": "rgba(20, 25, 31, 0.42)",
				"--dsw-specific-sidebar-nav-item-active": "#1D242B",
				"--dsw-alias-bg-mask-1": "rgba(0, 0, 0, 0.5)",
				"--dsw-alias-bg-mask-2": "rgba(0, 0, 0, 0.2)",
				"--dsw-alias-bg-mask-3": "rgba(0, 0, 0, 0.48)",
				"--dsw-alias-bg-module-platform": "#191F26",
				"--dsw-alias-bg-multi-select": "#1D242B",
				"--dsw-alias-bg-skeleton": "rgba(232, 227, 214, 0.08)",
				"--dsw-alias-border-l3": "rgba(232, 227, 214, 0.22)",
				"--dsw-alias-border-l4": "rgba(232, 227, 214, 0.28)",
				"--dsw-alias-border-inverted": "rgba(232, 227, 214, 0.10)",
				"--dsw-alias-button-info-fill": "#7FB4C4",
				"--dsw-alias-button-info-hover": "#96C2D0",
				"--dsw-alias-button-elevated-fill": "#191F26",
				"--dsw-alias-button-floating-fill": "#1D242B",
				"--dsw-alias-button-floating-hover": "#232B33",
				"--dsw-alias-interactive-bg-hover-solid": "#232B33",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(208, 122, 112, 0.18)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(127, 180, 196, 0.24)",
				"--dsw-alias-label-caption": "#B0A897",
				"--dsw-alias-label-primary-inverted": "#10151A",
				"--dsw-alias-label-primary-dimmed": "#CFC8B8",
				"--dsw-alias-label-dimmed": "#232B33",
				"--dsw-alias-markdown-citation": "#1D242B",
				"--dsw-alias-markdown-code-segment-selected": "#232B33",
				"--dsw-alias-markdown-code-segment-unselected": "#191F26",
				"--dsw-alias-markdown-placeholder": "#232B33",
				"--dsw-alias-scrollbar-bg-l2": "#2C353E",
				"--dsw-alias-scrollbar-hover-l2": "#3A444E",
				"--dsw-alias-state-success-secondary": "#A8C9B2",
				"--dsw-alias-state-warn-secondary": "#DCBA7E",
				"--dsw-alias-state-error-secondary": "#DA948C",
				"--dsw-alias-state-success-tertiary": "#22301F",
				"--dsw-alias-state-warn-tertiary": "#332A1C",
				"--dsw-alias-state-business-tertiary": "#24343A",
				"--dsw-alias-toast-bg": "#2C353E",
				"--dsw-specific-input-major": "#1D242B",
				"--dsw-specific-login-input": "#191F26",
				"--dsw-specific-menu": "#1D242B",
				"--dsw-specific-selector": "#1D242B",
				"--dsw-specific-sidebar-nav-item-hover": "#1D242B",
				"--dsw-specific-tip": "#24343A"
			})
		});

		// 「宋律·竹素」浅色：青竹冷白 × 石绿竹青 × 赭木
		const lightZhusu = Object.freeze({
			id: "song-grid-zhusu",
			colorScheme: "light",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#F3F6F2",
				"--dsw-alias-bg-layer-1": "#F8FAF7",
				"--dsw-alias-bg-layer-2": "#E9EFE7",
				"--dsw-alias-bg-layer-3": "#DEE6DB",
				"--dsw-alias-bg-overlay": "#D2DDD0",
				"--dsw-alias-label-primary": "#1F2922",
				"--dsw-alias-label-secondary": "#4B594F",
				"--dsw-alias-label-tertiary": "#5B6B60",
				"--dsw-alias-brand-primary": "#2D6F5A",
				"--dsw-alias-state-business-primary": "#2D6F5A",
				"--dsw-alias-state-success-primary": "#2E7454",
				"--dsw-alias-state-warn-primary": "#9E7630",
				"--dsw-alias-state-error-primary": "#B2463E",
				"--dsw-alias-border-l1": "rgba(31, 41, 34, 0.06)",
				"--dsw-alias-border-l2": "rgba(31, 41, 34, 0.12)",
				"--dsw-alias-interactive-bg-hover": "rgba(31, 41, 34, 0.06)",
				"--dsw-alias-interactive-bg-active": "rgba(31, 41, 34, 0.11)",
				"--dsw-alias-button-primary-fill": "#1F2922",
				"--dsw-alias-button-primary-hover": "#344238",
				"--dsw-alias-markdown-code-block": "#EAF0E8",
				"--dsw-alias-markdown-code-block-banner": "#EAF0E8",
				"--dsw-alias-markdown-inline-code": "#E6EDE4",
				"--dsw-alias-markdown-tag": "#DEE6DB",
				"--dsw-alias-scrollbar-bg-l1": "#DEE6DB",
				"--dsw-alias-scrollbar-hover-l1": "#D2DDD0",
				"--dsw-alias-tooltip-bg": "#1F2922",
				"--dsw-specific-bubble": "#E3EEE8",
				"--dsw-specific-bubble-highlight": "#D2E5DB",
				"--dsw-specific-sidebar-fill": "rgba(233, 239, 231, 0.66)",
				"--dsw-specific-sidebar-nav-item-active": "#DCE5DA",
				"--dsw-alias-bg-mask-1": "rgba(31, 41, 34, 0.24)",
				"--dsw-alias-bg-mask-2": "rgba(31, 41, 34, 0.12)",
				"--dsw-alias-bg-mask-3": "rgba(31, 41, 34, 0.48)",
				"--dsw-alias-bg-module-platform": "#F8FAF7",
				"--dsw-alias-bg-multi-select": "#E9EFE7",
				"--dsw-alias-bg-skeleton": "rgba(31, 41, 34, 0.08)",
				"--dsw-alias-border-l3": "rgba(31, 41, 34, 0.18)",
				"--dsw-alias-border-l4": "rgba(31, 41, 34, 0.24)",
				"--dsw-alias-border-inverted": "rgba(31, 41, 34, 0)",
				"--dsw-alias-button-info-fill": "#2D6F5A",
				"--dsw-alias-button-info-hover": "#255E4C",
				"--dsw-alias-button-elevated-fill": "#F8FAF7",
				"--dsw-alias-button-floating-fill": "#F8FAF7",
				"--dsw-alias-button-floating-hover": "#E9EFE7",
				"--dsw-alias-interactive-bg-hover-solid": "#E9EFE7",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(178, 70, 62, 0.08)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(45, 111, 90, 0.12)",
				"--dsw-alias-label-caption": "#5B6B60",
				"--dsw-alias-label-primary-inverted": "#F8FAF7",
				"--dsw-alias-label-primary-dimmed": "#1F2922",
				"--dsw-alias-label-dimmed": "#DEE6DB",
				"--dsw-alias-markdown-citation": "#E9EFE7",
				"--dsw-alias-markdown-code-segment-selected": "#F8FAF7",
				"--dsw-alias-markdown-code-segment-unselected": "#E9EFE7",
				"--dsw-alias-markdown-placeholder": "#DEE6DB",
				"--dsw-alias-scrollbar-bg-l2": "#DEE6DB",
				"--dsw-alias-scrollbar-hover-l2": "#D2DDD0",
				"--dsw-alias-state-success-secondary": "#4E9272",
				"--dsw-alias-state-warn-secondary": "#B68F4D",
				"--dsw-alias-state-error-secondary": "#C96A62",
				"--dsw-alias-state-success-tertiary": "#E1EFE7",
				"--dsw-alias-state-warn-tertiary": "#F1ECE0",
				"--dsw-alias-state-business-tertiary": "#E3EEE8",
				"--dsw-alias-toast-bg": "#344238",
				"--dsw-specific-input-major": "#F8FAF7",
				"--dsw-specific-login-input": "#EAF0E8",
				"--dsw-specific-menu": "#F8FAF7",
				"--dsw-specific-selector": "#EAF0E8",
				"--dsw-specific-sidebar-nav-item-hover": "#E9EFE7",
				"--dsw-specific-tip": "#E3EEE8"
			})
		});

		// 「宋律·藕荷」浅色：钧窑月白藕粉 × 暮岚紫 × 淡胭脂
		const lightOuhe = Object.freeze({
			id: "song-grid-ouhe",
			colorScheme: "light",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#F7F3F5",
				"--dsw-alias-bg-layer-1": "#FBF9FA",
				"--dsw-alias-bg-layer-2": "#EFE8EC",
				"--dsw-alias-bg-layer-3": "#E6DCE2",
				"--dsw-alias-bg-overlay": "#DACED6",
				"--dsw-alias-label-primary": "#2B2128",
				"--dsw-alias-label-secondary": "#5D4E57",
				"--dsw-alias-label-tertiary": "#6E5E68",
				"--dsw-alias-brand-primary": "#6B4C7A",
				"--dsw-alias-state-business-primary": "#6B4C7A",
				"--dsw-alias-state-success-primary": "#4A775C",
				"--dsw-alias-state-warn-primary": "#A67936",
				"--dsw-alias-state-error-primary": "#B5434A",
				"--dsw-alias-border-l1": "rgba(43, 33, 40, 0.06)",
				"--dsw-alias-border-l2": "rgba(43, 33, 40, 0.12)",
				"--dsw-alias-interactive-bg-hover": "rgba(43, 33, 40, 0.06)",
				"--dsw-alias-interactive-bg-active": "rgba(43, 33, 40, 0.11)",
				"--dsw-alias-button-primary-fill": "#2B2128",
				"--dsw-alias-button-primary-hover": "#42343E",
				"--dsw-alias-markdown-code-block": "#F1EBEF",
				"--dsw-alias-markdown-code-block-banner": "#F1EBEF",
				"--dsw-alias-markdown-inline-code": "#EFE8EC",
				"--dsw-alias-markdown-tag": "#E6DCE2",
				"--dsw-alias-scrollbar-bg-l1": "#E6DCE2",
				"--dsw-alias-scrollbar-hover-l1": "#DACED6",
				"--dsw-alias-tooltip-bg": "#2B2128",
				"--dsw-specific-bubble": "#EFE6F2",
				"--dsw-specific-bubble-highlight": "#E3D5E8",
				"--dsw-specific-sidebar-fill": "rgba(239, 232, 236, 0.66)",
				"--dsw-specific-sidebar-nav-item-active": "#E4D9E0",
				"--dsw-alias-bg-mask-1": "rgba(43, 33, 40, 0.24)",
				"--dsw-alias-bg-mask-2": "rgba(43, 33, 40, 0.12)",
				"--dsw-alias-bg-mask-3": "rgba(43, 33, 40, 0.48)",
				"--dsw-alias-bg-module-platform": "#FBF9FA",
				"--dsw-alias-bg-multi-select": "#EFE8EC",
				"--dsw-alias-bg-skeleton": "rgba(43, 33, 40, 0.08)",
				"--dsw-alias-border-l3": "rgba(43, 33, 40, 0.18)",
				"--dsw-alias-border-l4": "rgba(43, 33, 40, 0.24)",
				"--dsw-alias-border-inverted": "rgba(43, 33, 40, 0)",
				"--dsw-alias-button-info-fill": "#6B4C7A",
				"--dsw-alias-button-info-hover": "#5C406A",
				"--dsw-alias-button-elevated-fill": "#FBF9FA",
				"--dsw-alias-button-floating-fill": "#FBF9FA",
				"--dsw-alias-button-floating-hover": "#EFE8EC",
				"--dsw-alias-interactive-bg-hover-solid": "#EFE8EC",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(181, 67, 74, 0.08)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(107, 76, 122, 0.12)",
				"--dsw-alias-label-caption": "#6E5E68",
				"--dsw-alias-label-primary-inverted": "#FBF9FA",
				"--dsw-alias-label-primary-dimmed": "#2B2128",
				"--dsw-alias-label-dimmed": "#E6DCE2",
				"--dsw-alias-markdown-citation": "#EFE8EC",
				"--dsw-alias-markdown-code-segment-selected": "#FBF9FA",
				"--dsw-alias-markdown-code-segment-unselected": "#EFE8EC",
				"--dsw-alias-markdown-placeholder": "#E6DCE2",
				"--dsw-alias-scrollbar-bg-l2": "#E6DCE2",
				"--dsw-alias-scrollbar-hover-l2": "#DACED6",
				"--dsw-alias-state-success-secondary": "#67947A",
				"--dsw-alias-state-warn-secondary": "#BE9353",
				"--dsw-alias-state-error-secondary": "#CA686F",
				"--dsw-alias-state-success-tertiary": "#E7F0EA",
				"--dsw-alias-state-warn-tertiary": "#F3ECE2",
				"--dsw-alias-state-business-tertiary": "#EFE6F2",
				"--dsw-alias-toast-bg": "#42343E",
				"--dsw-specific-input-major": "#FBF9FA",
				"--dsw-specific-login-input": "#F1EBEF",
				"--dsw-specific-menu": "#FBF9FA",
				"--dsw-specific-selector": "#F1EBEF",
				"--dsw-specific-sidebar-nav-item-hover": "#EFE8EC",
				"--dsw-specific-tip": "#EFE6F2"
			})
		});

		// 「宋律·绢帛」浅色：古绢暖杏 × 浅绛赭石 × 石青
		const lightJuanbo = Object.freeze({
			id: "song-grid-juanbo",
			colorScheme: "light",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#F6F0E4",
				"--dsw-alias-bg-layer-1": "#FAF6EE",
				"--dsw-alias-bg-layer-2": "#ECE3D2",
				"--dsw-alias-bg-layer-3": "#E2D6C1",
				"--dsw-alias-bg-overlay": "#D6C7AE",
				"--dsw-alias-label-primary": "#2A2218",
				"--dsw-alias-label-secondary": "#5B4E3E",
				"--dsw-alias-label-tertiary": "#6B5D4B",
				"--dsw-alias-brand-primary": "#8A4E2F",
				"--dsw-alias-state-business-primary": "#8A4E2F",
				"--dsw-alias-state-success-primary": "#4B754E",
				"--dsw-alias-state-warn-primary": "#9E6E24",
				"--dsw-alias-state-error-primary": "#B04238",
				"--dsw-alias-border-l1": "rgba(42, 34, 24, 0.06)",
				"--dsw-alias-border-l2": "rgba(42, 34, 24, 0.13)",
				"--dsw-alias-interactive-bg-hover": "rgba(42, 34, 24, 0.06)",
				"--dsw-alias-interactive-bg-active": "rgba(42, 34, 24, 0.12)",
				"--dsw-alias-button-primary-fill": "#2A2218",
				"--dsw-alias-button-primary-hover": "#423628",
				"--dsw-alias-markdown-code-block": "#EFE7D8",
				"--dsw-alias-markdown-code-block-banner": "#EFE7D8",
				"--dsw-alias-markdown-inline-code": "#ECE3D2",
				"--dsw-alias-markdown-tag": "#E2D6C1",
				"--dsw-alias-scrollbar-bg-l1": "#E2D6C1",
				"--dsw-alias-scrollbar-hover-l1": "#D6C7AE",
				"--dsw-alias-tooltip-bg": "#2A2218",
				"--dsw-specific-bubble": "#F1E6D6",
				"--dsw-specific-bubble-highlight": "#E7D7C0",
				"--dsw-specific-sidebar-fill": "rgba(236, 227, 210, 0.66)",
				"--dsw-specific-sidebar-nav-item-active": "#DFD2BC",
				"--dsw-alias-bg-mask-1": "rgba(42, 34, 24, 0.24)",
				"--dsw-alias-bg-mask-2": "rgba(42, 34, 24, 0.12)",
				"--dsw-alias-bg-mask-3": "rgba(42, 34, 24, 0.48)",
				"--dsw-alias-bg-module-platform": "#FAF6EE",
				"--dsw-alias-bg-multi-select": "#ECE3D2",
				"--dsw-alias-bg-skeleton": "rgba(42, 34, 24, 0.08)",
				"--dsw-alias-border-l3": "rgba(42, 34, 24, 0.18)",
				"--dsw-alias-border-l4": "rgba(42, 34, 24, 0.25)",
				"--dsw-alias-border-inverted": "rgba(42, 34, 24, 0)",
				"--dsw-alias-button-info-fill": "#8A4E2F",
				"--dsw-alias-button-info-hover": "#764126",
				"--dsw-alias-button-elevated-fill": "#FAF6EE",
				"--dsw-alias-button-floating-fill": "#FAF6EE",
				"--dsw-alias-button-floating-hover": "#ECE3D2",
				"--dsw-alias-interactive-bg-hover-solid": "#ECE3D2",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(176, 66, 56, 0.08)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(138, 78, 47, 0.12)",
				"--dsw-alias-label-caption": "#6B5D4B",
				"--dsw-alias-label-primary-inverted": "#FAF6EE",
				"--dsw-alias-label-primary-dimmed": "#2A2218",
				"--dsw-alias-label-dimmed": "#E2D6C1",
				"--dsw-alias-markdown-citation": "#ECE3D2",
				"--dsw-alias-markdown-code-segment-selected": "#FAF6EE",
				"--dsw-alias-markdown-code-segment-unselected": "#ECE3D2",
				"--dsw-alias-markdown-placeholder": "#E2D6C1",
				"--dsw-alias-scrollbar-bg-l2": "#E2D6C1",
				"--dsw-alias-scrollbar-hover-l2": "#D6C7AE",
				"--dsw-alias-state-success-secondary": "#67916B",
				"--dsw-alias-state-warn-secondary": "#B68842",
				"--dsw-alias-state-error-secondary": "#C5655C",
				"--dsw-alias-state-success-tertiary": "#E6ECE3",
				"--dsw-alias-state-warn-tertiary": "#F1E8D6",
				"--dsw-alias-state-business-tertiary": "#F1E6D6",
				"--dsw-alias-toast-bg": "#423628",
				"--dsw-specific-input-major": "#FAF6EE",
				"--dsw-specific-login-input": "#EFE7D8",
				"--dsw-specific-menu": "#FAF6EE",
				"--dsw-specific-selector": "#EFE7D8",
				"--dsw-specific-sidebar-nav-item-hover": "#ECE3D2",
				"--dsw-specific-tip": "#F1E6D6"
			})
		});

		// 「宋律·松烟」深色：徽墨暖黑 × 琥珀灯火 × 霜青
		const darkSongyan = Object.freeze({
			id: "song-grid-songyan",
			colorScheme: "dark",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#161411",
				"--dsw-alias-bg-layer-1": "#1F1C18",
				"--dsw-alias-bg-layer-2": "#26221D",
				"--dsw-alias-bg-layer-3": "#2E2923",
				"--dsw-alias-bg-overlay": "#38322B",
				"--dsw-alias-label-primary": "#ECE4D5",
				"--dsw-alias-label-secondary": "#CFC5B3",
				"--dsw-alias-label-tertiary": "#AFA491",
				"--dsw-alias-brand-primary": "#D4A359",
				"--dsw-alias-state-business-primary": "#D4A359",
				"--dsw-alias-state-success-primary": "#8EB892",
				"--dsw-alias-state-warn-primary": "#E0B462",
				"--dsw-alias-state-error-primary": "#D67B70",
				"--dsw-alias-border-l1": "rgba(236, 228, 213, 0.08)",
				"--dsw-alias-border-l2": "rgba(236, 228, 213, 0.14)",
				"--dsw-alias-interactive-bg-hover": "rgba(236, 228, 213, 0.07)",
				"--dsw-alias-interactive-bg-active": "rgba(236, 228, 213, 0.12)",
				"--dsw-alias-button-primary-fill": "#ECE4D5",
				"--dsw-alias-button-primary-hover": "#DBD1BF",
				"--dsw-alias-markdown-code-block": "#1F1C18",
				"--dsw-alias-markdown-code-block-banner": "#1F1C18",
				"--dsw-alias-markdown-inline-code": "#26221D",
				"--dsw-alias-markdown-tag": "#26221D",
				"--dsw-alias-scrollbar-bg-l1": "#38322B",
				"--dsw-alias-scrollbar-hover-l1": "#484037",
				"--dsw-alias-tooltip-bg": "#38322B",
				"--dsw-specific-bubble": "#2C251C",
				"--dsw-specific-bubble-highlight": "#382F22",
				"--dsw-specific-sidebar-fill": "rgba(26, 23, 19, 0.46)",
				"--dsw-specific-sidebar-nav-item-active": "#26221D",
				"--dsw-alias-bg-mask-1": "rgba(0, 0, 0, 0.5)",
				"--dsw-alias-bg-mask-2": "rgba(0, 0, 0, 0.2)",
				"--dsw-alias-bg-mask-3": "rgba(0, 0, 0, 0.48)",
				"--dsw-alias-bg-module-platform": "#1F1C18",
				"--dsw-alias-bg-multi-select": "#26221D",
				"--dsw-alias-bg-skeleton": "rgba(236, 228, 213, 0.08)",
				"--dsw-alias-border-l3": "rgba(236, 228, 213, 0.22)",
				"--dsw-alias-border-l4": "rgba(236, 228, 213, 0.28)",
				"--dsw-alias-border-inverted": "rgba(236, 228, 213, 0.10)",
				"--dsw-alias-button-info-fill": "#D4A359",
				"--dsw-alias-button-info-hover": "#E0B471",
				"--dsw-alias-button-elevated-fill": "#1F1C18",
				"--dsw-alias-button-floating-fill": "#26221D",
				"--dsw-alias-button-floating-hover": "#2E2923",
				"--dsw-alias-interactive-bg-hover-solid": "#2E2923",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(214, 123, 112, 0.18)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(212, 163, 89, 0.24)",
				"--dsw-alias-label-caption": "#AFA491",
				"--dsw-alias-label-primary-inverted": "#161411",
				"--dsw-alias-label-primary-dimmed": "#CFC5B3",
				"--dsw-alias-label-dimmed": "#2E2923",
				"--dsw-alias-markdown-citation": "#26221D",
				"--dsw-alias-markdown-code-segment-selected": "#2E2923",
				"--dsw-alias-markdown-code-segment-unselected": "#1F1C18",
				"--dsw-alias-markdown-placeholder": "#2E2923",
				"--dsw-alias-scrollbar-bg-l2": "#38322B",
				"--dsw-alias-scrollbar-hover-l2": "#484037",
				"--dsw-alias-state-success-secondary": "#A9C8AB",
				"--dsw-alias-state-warn-secondary": "#E9C682",
				"--dsw-alias-state-error-secondary": "#E0978E",
				"--dsw-alias-state-success-tertiary": "#242D21",
				"--dsw-alias-state-warn-tertiary": "#352B1B",
				"--dsw-alias-state-business-tertiary": "#2C251C",
				"--dsw-alias-toast-bg": "#38322B",
				"--dsw-specific-input-major": "#26221D",
				"--dsw-specific-login-input": "#1F1C18",
				"--dsw-specific-menu": "#26221D",
				"--dsw-specific-selector": "#26221D",
				"--dsw-specific-sidebar-nav-item-hover": "#26221D",
				"--dsw-specific-tip": "#2C251C"
			})
		});

		// 「宋律·幽篁」深色：墨竹深林 × 碧玉荧绿 × 暖金萤火
		const darkYouhuang = Object.freeze({
			id: "song-grid-youhuang",
			colorScheme: "dark",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#0F1714",
				"--dsw-alias-bg-layer-1": "#16201C",
				"--dsw-alias-bg-layer-2": "#1C2823",
				"--dsw-alias-bg-layer-3": "#23312B",
				"--dsw-alias-bg-overlay": "#2C3C35",
				"--dsw-alias-label-primary": "#E4EAE2",
				"--dsw-alias-label-secondary": "#C3CEC0",
				"--dsw-alias-label-tertiary": "#9FAE9C",
				"--dsw-alias-brand-primary": "#74BE9A",
				"--dsw-alias-state-business-primary": "#74BE9A",
				"--dsw-alias-state-success-primary": "#7FC49D",
				"--dsw-alias-state-warn-primary": "#D6AF66",
				"--dsw-alias-state-error-primary": "#D47B74",
				"--dsw-alias-border-l1": "rgba(228, 234, 226, 0.08)",
				"--dsw-alias-border-l2": "rgba(228, 234, 226, 0.14)",
				"--dsw-alias-interactive-bg-hover": "rgba(228, 234, 226, 0.07)",
				"--dsw-alias-interactive-bg-active": "rgba(228, 234, 226, 0.12)",
				"--dsw-alias-button-primary-fill": "#E4EAE2",
				"--dsw-alias-button-primary-hover": "#D2DBD0",
				"--dsw-alias-markdown-code-block": "#16201C",
				"--dsw-alias-markdown-code-block-banner": "#16201C",
				"--dsw-alias-markdown-inline-code": "#1C2823",
				"--dsw-alias-markdown-tag": "#1C2823",
				"--dsw-alias-scrollbar-bg-l1": "#2C3C35",
				"--dsw-alias-scrollbar-hover-l1": "#3A4D44",
				"--dsw-alias-tooltip-bg": "#2C3C35",
				"--dsw-specific-bubble": "#1B2D25",
				"--dsw-specific-bubble-highlight": "#233A30",
				"--dsw-specific-sidebar-fill": "rgba(17, 26, 22, 0.44)",
				"--dsw-specific-sidebar-nav-item-active": "#1C2823",
				"--dsw-alias-bg-mask-1": "rgba(0, 0, 0, 0.5)",
				"--dsw-alias-bg-mask-2": "rgba(0, 0, 0, 0.2)",
				"--dsw-alias-bg-mask-3": "rgba(0, 0, 0, 0.48)",
				"--dsw-alias-bg-module-platform": "#16201C",
				"--dsw-alias-bg-multi-select": "#1C2823",
				"--dsw-alias-bg-skeleton": "rgba(228, 234, 226, 0.08)",
				"--dsw-alias-border-l3": "rgba(228, 234, 226, 0.22)",
				"--dsw-alias-border-l4": "rgba(228, 234, 226, 0.28)",
				"--dsw-alias-border-inverted": "rgba(228, 234, 226, 0.10)",
				"--dsw-alias-button-info-fill": "#74BE9A",
				"--dsw-alias-button-info-hover": "#8ACBAE",
				"--dsw-alias-button-elevated-fill": "#16201C",
				"--dsw-alias-button-floating-fill": "#1C2823",
				"--dsw-alias-button-floating-hover": "#23312B",
				"--dsw-alias-interactive-bg-hover-solid": "#23312B",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(212, 123, 116, 0.18)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(116, 190, 154, 0.24)",
				"--dsw-alias-label-caption": "#9FAE9C",
				"--dsw-alias-label-primary-inverted": "#0F1714",
				"--dsw-alias-label-primary-dimmed": "#C3CEC0",
				"--dsw-alias-label-dimmed": "#23312B",
				"--dsw-alias-markdown-citation": "#1C2823",
				"--dsw-alias-markdown-code-segment-selected": "#23312B",
				"--dsw-alias-markdown-code-segment-unselected": "#16201C",
				"--dsw-alias-markdown-placeholder": "#23312B",
				"--dsw-alias-scrollbar-bg-l2": "#2C3C35",
				"--dsw-alias-scrollbar-hover-l2": "#3A4D44",
				"--dsw-alias-state-success-secondary": "#9BD1B4",
				"--dsw-alias-state-warn-secondary": "#E2C384",
				"--dsw-alias-state-error-secondary": "#DF9892",
				"--dsw-alias-state-success-tertiary": "#1A2E23",
				"--dsw-alias-state-warn-tertiary": "#2E2A1B",
				"--dsw-alias-state-business-tertiary": "#1B2D25",
				"--dsw-alias-toast-bg": "#2C3C35",
				"--dsw-specific-input-major": "#1C2823",
				"--dsw-specific-login-input": "#16201C",
				"--dsw-specific-menu": "#1C2823",
				"--dsw-specific-selector": "#1C2823",
				"--dsw-specific-sidebar-nav-item-hover": "#1C2823",
				"--dsw-specific-tip": "#1B2D25"
			})
		});

		// 「宋律·紫宸」深色：玄靛夜空 × 雪青月华 × 绛金
		const darkZichen = Object.freeze({
			id: "song-grid-zichen",
			colorScheme: "dark",
			tokens: Object.freeze({
				"--dsw-alias-bg-base": "#13111A",
				"--dsw-alias-bg-layer-1": "#1C1925",
				"--dsw-alias-bg-layer-2": "#231F2E",
				"--dsw-alias-bg-layer-3": "#2B2638",
				"--dsw-alias-bg-overlay": "#352F44",
				"--dsw-alias-label-primary": "#EAE5EE",
				"--dsw-alias-label-secondary": "#CCC4D4",
				"--dsw-alias-label-tertiary": "#ABA1B5",
				"--dsw-alias-brand-primary": "#B393D6",
				"--dsw-alias-state-business-primary": "#B393D6",
				"--dsw-alias-state-success-primary": "#8BBCA0",
				"--dsw-alias-state-warn-primary": "#DBB06B",
				"--dsw-alias-state-error-primary": "#DC7C86",
				"--dsw-alias-border-l1": "rgba(234, 229, 238, 0.08)",
				"--dsw-alias-border-l2": "rgba(234, 229, 238, 0.14)",
				"--dsw-alias-interactive-bg-hover": "rgba(234, 229, 238, 0.07)",
				"--dsw-alias-interactive-bg-active": "rgba(234, 229, 238, 0.12)",
				"--dsw-alias-button-primary-fill": "#EAE5EE",
				"--dsw-alias-button-primary-hover": "#D8D1DF",
				"--dsw-alias-markdown-code-block": "#1C1925",
				"--dsw-alias-markdown-code-block-banner": "#1C1925",
				"--dsw-alias-markdown-inline-code": "#231F2E",
				"--dsw-alias-markdown-tag": "#231F2E",
				"--dsw-alias-scrollbar-bg-l1": "#352F44",
				"--dsw-alias-scrollbar-hover-l1": "#453E57",
				"--dsw-alias-tooltip-bg": "#352F44",
				"--dsw-specific-bubble": "#272036",
				"--dsw-specific-bubble-highlight": "#322945",
				"--dsw-specific-sidebar-fill": "rgba(21, 18, 29, 0.44)",
				"--dsw-specific-sidebar-nav-item-active": "#231F2E",
				"--dsw-alias-bg-mask-1": "rgba(0, 0, 0, 0.5)",
				"--dsw-alias-bg-mask-2": "rgba(0, 0, 0, 0.2)",
				"--dsw-alias-bg-mask-3": "rgba(0, 0, 0, 0.48)",
				"--dsw-alias-bg-module-platform": "#1C1925",
				"--dsw-alias-bg-multi-select": "#231F2E",
				"--dsw-alias-bg-skeleton": "rgba(234, 229, 238, 0.08)",
				"--dsw-alias-border-l3": "rgba(234, 229, 238, 0.22)",
				"--dsw-alias-border-l4": "rgba(234, 229, 238, 0.28)",
				"--dsw-alias-border-inverted": "rgba(234, 229, 238, 0.10)",
				"--dsw-alias-button-info-fill": "#B393D6",
				"--dsw-alias-button-info-hover": "#C3A7E2",
				"--dsw-alias-button-elevated-fill": "#1C1925",
				"--dsw-alias-button-floating-fill": "#231F2E",
				"--dsw-alias-button-floating-hover": "#2B2638",
				"--dsw-alias-interactive-bg-hover-solid": "#2B2638",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(220, 124, 134, 0.18)",
				"--dsw-alias-interactive-bg-hover-accent": "rgba(179, 147, 214, 0.24)",
				"--dsw-alias-label-caption": "#ABA1B5",
				"--dsw-alias-label-primary-inverted": "#13111A",
				"--dsw-alias-label-primary-dimmed": "#CCC4D4",
				"--dsw-alias-label-dimmed": "#2B2638",
				"--dsw-alias-markdown-citation": "#231F2E",
				"--dsw-alias-markdown-code-segment-selected": "#2B2638",
				"--dsw-alias-markdown-code-segment-unselected": "#1C1925",
				"--dsw-alias-markdown-placeholder": "#2B2638",
				"--dsw-alias-scrollbar-bg-l2": "#352F44",
				"--dsw-alias-scrollbar-hover-l2": "#453E57",
				"--dsw-alias-state-success-secondary": "#A5CEB6",
				"--dsw-alias-state-warn-secondary": "#E5C489",
				"--dsw-alias-state-error-secondary": "#E69BA3",
				"--dsw-alias-state-success-tertiary": "#1F2D27",
				"--dsw-alias-state-warn-tertiary": "#322921",
				"--dsw-alias-state-business-tertiary": "#272036",
				"--dsw-alias-toast-bg": "#352F44",
				"--dsw-specific-input-major": "#231F2E",
				"--dsw-specific-login-input": "#1C1925",
				"--dsw-specific-menu": "#231F2E",
				"--dsw-specific-selector": "#231F2E",
				"--dsw-specific-sidebar-nav-item-hover": "#231F2E",
				"--dsw-specific-tip": "#272036"
			})
		});

		const LIGHT_THEMES = Object.freeze([light, lightZhusu, lightOuhe, lightJuanbo]);
		const DARK_THEMES = Object.freeze([dark, darkSongyan, darkYouhuang, darkZichen]);
		const ALL_THEMES = Object.freeze([...LIGHT_THEMES, ...DARK_THEMES]);
		const THEME_BY_ID = Object.freeze(Object.fromEntries(ALL_THEMES.map((t) => [t.id, t])));
		const DEFAULT_LIGHT_ID = light.id;
		const DEFAULT_DARK_ID = dark.id;

		// ---- 排版层 CSS -----------------------------------------------------
		const TYPO_CSS = `
/* 宋律 Songgrid 排版层 */
:root {
  /* 系统宋体兜底排在黑体之前：webfont 拉不到时（离线 / CDN 被墙 / 404）中文仍然是宋体，
     而不是掉到 PingFang / 微软雅黑 —— 那会把「宣纸 + 宋体」的观感直接砍一半。 */
  --songgrid-body-font: 'Noto Serif SC', 'Songti SC', 'STSong', 'Source Han Serif SC', 'Noto Serif CJK SC', 'SimSun', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}
@font-face {
  font-family: 'Noto Serif SC';
  font-style: normal;
  font-display: swap;
  font-weight: 400;
  /* 原来指向 registry.npmmirror.com/.../files/...，那是 npmmirror 的 registry 路径，
     只提供 tarball，per-file 一律 404（issue #1）—— 中文从来没用上宋体。
     改用 jsDelivr，并把 unpkg 作为第二备选（@font-face 的 src 列表按顺序回退）。 */
  src: url(https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-sc@5.2.8/files/noto-serif-sc-chinese-simplified-400-normal.woff2) format('woff2'),
       url(https://unpkg.com/@fontsource/noto-serif-sc@5.2.8/files/noto-serif-sc-chinese-simplified-400-normal.woff2) format('woff2');
  unicode-range: U+3000-303F, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2A6DF;
}
/* 正文改用宋体这件事，只在宋律挂着时生效：没选中就不该动宿主的排版。
   （--songgrid-body-font 与 @font-face 留着无害，它们只是定义，不套用到宿主元素上。） */
html[data-songgrid-theme="on"] body {
  --dsw-font-markdown-base-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-base-strong-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-base-italic-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-base-strong-italic-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-small-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-small-strong-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-small-italic-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-small-strong-italic-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-table-font-family: var(--songgrid-body-font);
  --dsw-font-markdown-table-head-font-family: var(--songgrid-body-font);
}
`;

		// ---- 结构层 CSS（素石尺度语汇）---------------------------------------
		const STRUCTURE_CSS = `
/* 宋律 Songgrid 结构层 —— 素石 Plain Stone 的尺度语汇
   ------------------------------------------------------------------
   只定义「尺度与约束」：间距 / 圆角 / 行高 / 动效 / 焦点环 / 图标尺寸。
   刻意不含任何颜色与字体 —— 颜色归 --dsw-alias-*，字体归 TYPO_CSS。
   命名空间 --sg-*，与宿主 --dsw-* / --dsl-* 互不干扰。

   为什么需要这一层：宋律此前的 CSS 里散落着 gap:8px / padding:6px 10px /
   border-radius:5px·6px·8px / transition:.12s —— 同一件事每次重新取值。
   这里把它们收敛成一把梯子，之后所有新样式按角色取用，不再写裸值。

   值来自素石 ~/.agents/skills/plain-stone-design-system（v2.4.0）。 */
:root {
  /* 间距 · 4pt grid（素石 --s-1..12） */
  --sg-space-1: 4px;   --sg-space-2: 8px;   --sg-space-3: 12px;
  --sg-space-4: 16px;  --sg-space-5: 20px;  --sg-space-6: 24px;
  --sg-space-7: 28px;  --sg-space-8: 32px;  --sg-space-9: 40px;
  --sg-space-10: 48px; --sg-space-11: 64px; --sg-space-12: 80px;
  /* 间距别名 · 按用途取用，不按数值 */
  --sg-gap-tight: var(--sg-space-2);
  --sg-gap-inline: var(--sg-space-3);
  --sg-gap-default: var(--sg-space-4);
  --sg-gap-block: var(--sg-space-6);
  --sg-gap-section: var(--sg-space-9);

  /* 圆角 · 素石只有两档（2 / 4px） */
  --sg-radius-sm: 2px;
  --sg-radius-md: 4px;

  /* 行高 · 四档（素石 --lh-*） */
  --sg-lh-tight: 1.12;
  --sg-lh-snug: 1.5;
  --sg-lh-base: 1.65;
  --sg-lh-loose: 1.8;

  /* 动效 · 时长与曲线（素石 --dur-* / --ease-*） */
  --sg-dur-instant: 80ms;
  --sg-dur-fast: 120ms;
  --sg-dur-base: 150ms;
  --sg-dur-slow: 250ms;
  --sg-dur-slower: 400ms;
  --sg-ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
  --sg-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --sg-ease-emphasized: cubic-bezier(0.2, 0.7, 0.2, 1);

  /* 焦点环 · 只绑定既有 brand token，不新增颜色 */
  --sg-focus-width: 2px;
  --sg-focus-offset: 3px;
  --sg-focus-color: var(--dsw-alias-brand-primary);

  /* 图标尺寸 */
  --sg-icon-sm: 14px;
  --sg-icon-md: 16px;
  --sg-icon-lg: 20px;
  --sg-icon-xl: 24px;
}
`;

		// ---- 图标层 CSS（素石 mask 图标）-------------------------------------
		const ICON_CSS = `
/* 宋律 Songgrid 图标层 —— 素石的 mask 图标系统（46 个 Lucide 字形）
   ------------------------------------------------------------------
   用法：<span class="sg-icon sg-icon-check"></span>
         <span class="sg-icon lg sg-icon-search"></span>
   走 mask + currentColor，所以图标自动跟随父级文字颜色，且零外部依赖。
   宋律此前完全没有图标语汇，这一层是新增能力。 */
.sg-icon {
  display: inline-block;
  width: var(--sg-icon-size, var(--sg-icon-md));
  height: var(--sg-icon-size, var(--sg-icon-md));
  vertical-align: -2px;
  background-color: currentColor;
  -webkit-mask: var(--sg-icon-glyph) center / contain no-repeat;
          mask: var(--sg-icon-glyph) center / contain no-repeat;
  flex-shrink: 0;
}
.sg-icon.sm { --sg-icon-size: var(--sg-icon-sm); }
.sg-icon.lg { --sg-icon-size: var(--sg-icon-lg); }
.sg-icon.xl { --sg-icon-size: var(--sg-icon-xl); }
.sg-icon-check { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg>"); }
.sg-icon-x { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'><line x1='18' y1='6' x2='6' y2='18'/><line x1='6' y1='6' x2='18' y2='18'/></svg>"); }
.sg-icon-arrow-right { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><line x1='5' y1='12' x2='19' y2='12'/><polyline points='12 5 19 12 12 19'/></svg>"); }
.sg-icon-chevron-right { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='9 6 15 12 9 18'/></svg>"); }
.sg-icon-search { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='8'/><line x1='21' y1='21' x2='16.65' y2='16.65'/></svg>"); }
.sg-icon-plus { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round'><line x1='12' y1='5' x2='12' y2='19'/><line x1='5' y1='12' x2='19' y2='12'/></svg>"); }
.sg-icon-alert-triangle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'><path d='M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z'/><line x1='12' y1='9' x2='12' y2='13'/><line x1='12' y1='17' x2='12.01' y2='17'/></svg>"); }
.sg-icon-alert-circle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><line x1='12' y1='8' x2='12' y2='12'/><line x1='12' y1='16' x2='12.01' y2='16'/></svg>"); }
.sg-icon-info { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><line x1='12' y1='16' x2='12' y2='12'/><line x1='12' y1='8' x2='12.01' y2='8'/></svg>"); }
.sg-icon-help-circle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><path d='M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'/><line x1='12' y1='17' x2='12.01' y2='17'/></svg>"); }
.sg-icon-lightbulb { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M9 18h6'/><path d='M10 22h4'/><path d='M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.49.39 2.5 1.5 3.5.76.76 1.23 1.52 1.41 2.5'/></svg>"); }
.sg-icon-check-circle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M22 11.08V12a10 10 0 1 1-5.93-9.14'/><polyline points='22 4 12 14.01 9 11.01'/></svg>"); }
.sg-icon-x-circle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><line x1='15' y1='9' x2='9' y2='15'/><line x1='9' y1='9' x2='15' y2='15'/></svg>"); }
.sg-icon-zap { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'/></svg>"); }
.sg-icon-pencil { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M12 20h9'/><path d='M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z'/></svg>"); }
.sg-icon-file-text { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='16' y1='13' x2='8' y2='13'/><line x1='16' y1='17' x2='8' y2='17'/><polyline points='10 9 9 9 8 9'/></svg>"); }
.sg-icon-book { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>"); }
.sg-icon-bookmark { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/></svg>"); }
.sg-icon-tag { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z'/><line x1='7' y1='7' x2='7.01' y2='7'/></svg>"); }
.sg-icon-quote { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z'/><path d='M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z'/></svg>"); }
.sg-icon-bar-chart { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><line x1='12' y1='20' x2='12' y2='10'/><line x1='18' y1='20' x2='18' y2='4'/><line x1='6' y1='20' x2='6' y2='16'/></svg>"); }
.sg-icon-line-chart { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M3 3v18h18'/><path d='m19 9-5 5-4-4-3 3'/></svg>"); }
.sg-icon-pie-chart { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21.21 15.89A10 10 0 1 1 8 2.83'/><path d='M22 12A10 10 0 0 0 12 2v10z'/></svg>"); }
.sg-icon-target { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><circle cx='12' cy='12' r='6'/><circle cx='12' cy='12' r='2'/></svg>"); }
.sg-icon-home { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><polyline points='9 22 9 12 15 12 15 22'/></svg>"); }
.sg-icon-settings { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'/><circle cx='12' cy='12' r='3'/></svg>"); }
.sg-icon-menu { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><line x1='3' y1='6' x2='21' y2='6'/><line x1='3' y1='12' x2='21' y2='12'/><line x1='3' y1='18' x2='21' y2='18'/></svg>"); }
.sg-icon-more-horizontal { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='1'/><circle cx='19' cy='12' r='1'/><circle cx='5' cy='12' r='1'/></svg>"); }
.sg-icon-clock { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/></svg>"); }
.sg-icon-calendar { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='4' width='18' height='18' rx='2' ry='2'/><line x1='16' y1='2' x2='16' y2='6'/><line x1='8' y1='2' x2='8' y2='6'/><line x1='3' y1='10' x2='21' y2='10'/></svg>"); }
.sg-icon-history { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'/><path d='M3 3v5h5'/><path d='M12 7v5l4 2'/></svg>"); }
.sg-icon-folder { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>"); }
.sg-icon-download { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/><polyline points='7 10 12 15 17 10'/><line x1='12' y1='15' x2='12' y2='3'/></svg>"); }
.sg-icon-upload { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/><polyline points='17 8 12 3 7 8'/><line x1='12' y1='3' x2='12' y2='15'/></svg>"); }
.sg-icon-paperclip { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48'/></svg>"); }
.sg-icon-mail { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z'/><polyline points='22,6 12,13 2,6'/></svg>"); }
.sg-icon-message-circle { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'/></svg>"); }
.sg-icon-bell { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9'/><path d='M10.3 21a1.94 1.94 0 0 0 3.4 0'/></svg>"); }
.sg-icon-share { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><circle cx='18' cy='5' r='3'/><circle cx='6' cy='12' r='3'/><circle cx='18' cy='19' r='3'/><line x1='8.59' y1='13.51' x2='15.42' y2='17.49'/><line x1='15.41' y1='6.51' x2='8.59' y2='10.49'/></svg>"); }
.sg-icon-star { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/></svg>"); }
.sg-icon-flame { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'/></svg>"); }
.sg-icon-rocket { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z'/><path d='M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z'/><path d='M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0'/><path d='M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'/></svg>"); }
.sg-icon-link { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'/><path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'/></svg>"); }
.sg-icon-external-link { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/><polyline points='15 3 21 3 21 9'/><line x1='10' y1='14' x2='21' y2='3'/></svg>"); }
.sg-icon-eye { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'/><circle cx='12' cy='12' r='3'/></svg>"); }
.sg-icon-eye-off { --sg-icon-glyph: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24'/><line x1='1' y1='1' x2='23' y2='23'/></svg>"); }
`;

		// ---- 语义强调层 CSS（素石的第二个强调角色）---------------------------
		const SEMANTIC_CSS = `
/* 宋律 Songgrid 语义强调层 —— 素石带来的第二个强调角色
   ------------------------------------------------------------------
   宋律此前只有「功能色」（天青），没有「编辑性强调色」。素石带窑铜来补这位。
   两者角色不同、色相相隔 174°，各管各的，不冲突：

     功能色   --sg-accent-functional   能不能点 / 选没选中（按钮·焦点·选中·链接）
     编辑性   --sg-accent-editorial    值不值得看（引用·标记·关键强调）

   素石自己的分工也是这样：accent 面积 ≤5%，只用于 § 标记、赢家行、hover、
   印章 —— 从不用在大面积表面上。所以窑铜不进按钮，只进「值得多看一眼」的位置。

   这是宋律主题里唯一新增的颜色角色；中性色与功能色仍归 --dsw-alias-*。 */
:root {
  --sg-accent-functional: var(--dsw-alias-brand-primary);
  --sg-accent-editorial: #9A6B50;
}
body[data-ds-dark-theme] {
  /* 素石深色把窑铜提亮两档，否则在暖黑上读不出来 */
  --sg-accent-editorial: #C9956E;
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-zhusu"] body:not([data-ds-dark-theme]) {
  --sg-accent-editorial: #8E6843;
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-ouhe"] body:not([data-ds-dark-theme]) {
  --sg-accent-editorial: #A06055;
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-juanbo"] body:not([data-ds-dark-theme]) {
  --sg-accent-editorial: #3D6A78;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-songyan"] body[data-ds-dark-theme] {
  --sg-accent-editorial: #7EAAB5;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-youhuang"] body[data-ds-dark-theme] {
  --sg-accent-editorial: #C9A46E;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-zichen"] body[data-ds-dark-theme] {
  --sg-accent-editorial: #D69B78;
}

/* 引用块是宿主 markdown 里唯一的「编辑性强调」位：它现在用
   --dsw-alias-label-caption 的灰线画左边框，等于没有强调。
   只改颜色不改宽度 —— 2px 是宿主的所有权。同样只在宋律挂着时生效。 */
html[data-songgrid-theme="on"] [class*="_markdown_"] blockquote {
  border-left-color: var(--sg-accent-editorial);
}
`;

		// ---- 选择器行 CSS ---------------------------------------------------
		const PICKER_CSS = `
/* 选择器行 —— 全部按结构层 token 取用，不再出现裸 px / ms。
   改动说明：6px 10px 这类不在 4pt grid 上的 padding 收进 grid；
   圆角从 5/6/8px 三个随手值收敛到 --sg-radius-sm/md 两档。 */
.songgrid-group{flex-direction:column;gap:var(--sg-gap-tight);display:flex}
.songgrid-title{color:var(--dsw-alias-label-primary);font-size:14px;line-height:var(--sg-lh-snug)}
.songgrid-subTitle{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:var(--sg-lh-snug);margin-top:var(--sg-space-1)}
.songgrid-cubeRow{gap:var(--sg-gap-tight);display:flex}
.songgrid-themeList{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--sg-gap-tight);display:grid}
@media (max-width:520px){.songgrid-themeList{grid-template-columns:repeat(2,minmax(0,1fr))}}
.songgrid-themeCube,.songgrid-themeItem{background:var(--dsw-alias-button-elevated-fill);color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);cursor:pointer;transition:background-color var(--sg-dur-fast) var(--sg-ease-out),border-color var(--sg-dur-fast) var(--sg-ease-out),color var(--sg-dur-fast) var(--sg-ease-out)}
.songgrid-themeCube:hover,.songgrid-themeItem:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.songgrid-themeCube:focus-visible,.songgrid-themeItem:focus-visible{outline:var(--sg-focus-width) solid var(--sg-focus-color);outline-offset:var(--sg-focus-offset)}
.songgrid-themeCube.songgrid-selected,.songgrid-themeItem.songgrid-selected{background:var(--dsw-alias-interactive-bg-active);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}
.songgrid-themeCube{border-radius:var(--sg-radius-md);flex:1;padding:var(--sg-space-2) var(--sg-space-3);font-size:13px;line-height:var(--sg-lh-snug)}
.songgrid-themeItem{text-align:left;border-radius:var(--sg-radius-md);align-items:center;gap:var(--sg-gap-tight);padding:var(--sg-space-2) var(--sg-space-3);font-size:12px;line-height:var(--sg-lh-snug);display:flex}
.songgrid-swatch{width:20px;height:20px;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2);border-radius:var(--sg-radius-sm);flex:none;align-items:flex-end;display:flex;overflow:hidden}
.songgrid-swatchAccent{width:100%;height:6px;display:block}
.songgrid-themeName{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.songgrid-tick{background:var(--dsw-alias-brand-primary);opacity:0;border-radius:50%;flex:none;width:var(--sg-space-1);height:var(--sg-space-1);margin-left:auto}
.songgrid-themeItem.songgrid-selected .songgrid-tick{opacity:1}
`;

		// ---- 山水背景 CSS（增强对比度版）----
		const BACKGROUND_CSS = `
/* 宋律 Songgrid 山水背景层：浅色=青绿山水，深色=远山孤舟明月（见 generate-moonlit-night.mjs）
   只在宋律调色板层挂着时生效（html[data-songgrid-theme="on"]，由 enableLayer/disableLayerNow 维护）。
   理由：主题没启用却只有山水在，就是「有背景、没配色、侧栏还是不透明」的半应用态 ——
   比完全没有背景更难看，也让人以为主题坏了。要么整身宋律，要么一点都不动。

   **别用宿主 CSS Modules 的哈希类名**（曾经写死 .pI_x6G_frame / .wSkVaW_root）。
   哈希是每个构建、每个宿主版本各自生成的：web 版 0.2.2 是 pI_x6G_frame，桌面版 0.2.1
   是 PIRFFq_frame —— 同一个主题在两个入口一个有一个没有，而颜色（走 --dsw-* 变量）
   照常生效，表现就是「只有颜色更新，没有背景」。桌面版 0.2.1-rc.3 实测：
     [class*="_frame"]                      → PIRFFq_frame（整窗框架）
     [class*="_root"]:has([class*="_scrollBody"]) → kiGsTW_root（对话区根，唯一命中）
   本地名（frame / root / scrollBody）跨构建稳定，哈希前缀不稳定。 */

/* 山水画成 body 的固定伪元素，不新增任何 DOM 节点。
   演进史（每一步都是真机上的失败，别再走回去）：
     ① 画在 _frame 上 + background-attachment: fixed
        → 把承载拖拽区的元素提升成固定背景合成层，-webkit-app-region: drag 失效，拖不动窗口。
     ② 塞一个 position:fixed 的 <div> 进 body
        → body 的直接子元素被宿主规则 body > :not(#root) { -webkit-app-region: no-drag }
          打成 no-drag；负 z-index 又画在框架之前，于是整块视口的 no-drag 把拖拽区减成空。
     ③ 画在 <html> 上（canvas）
        → 桌面版里 body 自己是不透明底色（app 里这条改不动），canvas 被整个盖住，背景直接看不见。
   为什么伪元素能同时成立：
     · 它画在 body 的层叠上下文里、负 z-index 的那一层 —— 也就是 **body 底色之上、内容之下**，
       所以不再依赖「body 必须透明」（③ 就死在那个依赖上）；
     · 它不是一个元素，body > :not(#root) 匹配不到它，不产生任何 no-drag 矩形；
     · 它自带 position:fixed，山水照样钉在视口上。
   配套：_frame 保持透明，否则它自己的底色会把这一层盖住。 */
html[data-songgrid-theme="on"] body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  -webkit-app-region: auto;   /* 明确「无区域」：唯一不能写的是 no-drag，那正是②翻车的原因 */
  /* 不能用 cover：这张图是 1920×1200（1.6 : 1），而桌面版窗口常被拉成竖向窄窗。
     cover 会把中间一小条放大铺满 —— 横向裁掉两侧后，月亮（在 77% 处）和整片山脊
     都落在裁掉的区域里，窗口里就只剩一片黑。实测：1440×900 下很好看，1000×1600
     下什么都没有。改成 100% 100% 拉伸：构图轻微变形，但整幅山水永远完整可见。 */
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  /* 夜墨这张图本身就是近黑底（#0B0F14），再压一层暗 scrim 等于把它抹掉。
     所以这里反过来：用一层极淡的冷雾把黑位抬起来，再用 brightness 把山脊与月光推出来。
     实测（窗口截屏采样）：抬之前对话区底色 rgb(13,17,21)、月亮处 rgb(40,52,58)——
     在正常屏幕上就是「一片黑」。 */
  /* 别用 contrast() 压动态范围 —— 它把颜色一起压掉：月色与船灯（#C9A46A / #E8C489，
     整幅画唯一的暖点）会褪成灰，画就没"意味"了（用户原话）。
     改成「提亮 + 加饱和 + 一层墨色罩」：罩子按比例压暗所有像素（含月光），明暗层次
     保留，色相不丢；亮度与饱和在罩子下面先把结构和颜色提起来。 */
  filter: brightness(1.15) saturate(1.35);
  background-image:
    linear-gradient(180deg, rgba(10, 14, 19, 0.63) 0%, rgba(10, 14, 19, 0.53) 45%, rgba(10, 14, 19, 0.63) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201200%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%0A%3Cfilter%20id%3D%22haze%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2222%22%2F%3E%3C%2Ffilter%3E%0A%3Cfilter%20id%3D%22soft%22%3E%3CfeGaussianBlur%20stdDeviation%3D%227%22%2F%3E%3C%2Ffilter%3E%0A%3CradialGradient%20id%3D%22moonglow%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23E6EFF1%22%20stop-opacity%3D%220.58%22%2F%3E%3Cstop%20offset%3D%220.42%22%20stop-color%3D%22%23D8E4E6%22%20stop-opacity%3D%220.22%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23D8E4E6%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3CradialGradient%20id%3D%22moonhalo%22%3E%3Cstop%20offset%3D%220.55%22%20stop-color%3D%22%23EAF2F3%22%20stop-opacity%3D%220.30%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23EAF2F3%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3ClinearGradient%20id%3D%22m0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238FA3B0%22%20stop-opacity%3D%220.74%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233C4F5D%22%20stop-opacity%3D%220.44%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22m1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2343566A%22%20stop-opacity%3D%220.86%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2318222A%22%20stop-opacity%3D%220.56%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22m2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2333424F%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2306080B%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22water%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%230C141A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2306080B%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22shaft%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23E2EDEF%22%20stop-opacity%3D%220.38%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238FA6AA%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%0A%3C%2Fdefs%3E%0A%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22%230B0F14%22%2F%3E%0A%3Ccircle%20cx%3D%22422.2%22%20cy%3D%2283.5%22%20r%3D%221.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%22184.6%22%20cy%3D%22360.2%22%20r%3D%220.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%22262.6%22%20cy%3D%2291.9%22%20r%3D%221.6%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22290.5%22%20cy%3D%22216.5%22%20r%3D%221.2%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%22177.2%22%20cy%3D%22205.6%22%20r%3D%221.4%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%221239.4%22%20cy%3D%22161.1%22%20r%3D%221.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221287.9%22%20cy%3D%22262%22%20r%3D%220.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%22480.5%22%20cy%3D%22309.7%22%20r%3D%221.6%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%22921%22%20cy%3D%22219.8%22%20r%3D%221.3%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%221163.1%22%20cy%3D%22418.2%22%20r%3D%221.5%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22499.2%22%20cy%3D%22412.5%22%20r%3D%221.4%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%221027.5%22%20cy%3D%22371.4%22%20r%3D%221.6%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221753.5%22%20cy%3D%22107.4%22%20r%3D%221.2%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%221668.9%22%20cy%3D%22166.4%22%20r%3D%221.8%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221752%22%20cy%3D%2292.1%22%20r%3D%221.5%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22575.6%22%20cy%3D%22348.7%22%20r%3D%221.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%22829.7%22%20cy%3D%22259.4%22%20r%3D%221.4%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22799%22%20cy%3D%22421%22%20r%3D%221%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%221698.5%22%20cy%3D%22202%22%20r%3D%221.8%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221169.1%22%20cy%3D%22354.4%22%20r%3D%221.6%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22736.7%22%20cy%3D%22223.2%22%20r%3D%221.2%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%22311.9%22%20cy%3D%22113.4%22%20r%3D%220.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.4%22%2F%3E%0A%3Ccircle%20cx%3D%221037%22%20cy%3D%22176.5%22%20r%3D%221.4%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22242.3%22%20cy%3D%22334.7%22%20r%3D%221.3%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22778.8%22%20cy%3D%22300.5%22%20r%3D%221.5%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%221248.6%22%20cy%3D%22213.9%22%20r%3D%221.8%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221101.2%22%20cy%3D%22334.2%22%20r%3D%221.6%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Ccircle%20cx%3D%22728.5%22%20cy%3D%22154.6%22%20r%3D%221.9%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.2%22%2F%3E%0A%3Ccircle%20cx%3D%221620%22%20cy%3D%22122.2%22%20r%3D%221.3%22%20fill%3D%22%23E4EDEF%22%20opacity%3D%220.3%22%2F%3E%0A%3Cellipse%20cx%3D%221490%22%20cy%3D%22302%22%20rx%3D%22270%22%20ry%3D%22240%22%20fill%3D%22url(%23moonglow)%22%2F%3E%0A%3Ccircle%20cx%3D%221490%22%20cy%3D%22302%22%20r%3D%22113.4%22%20fill%3D%22url(%23moonhalo)%22%2F%3E%0A%3Ccircle%20cx%3D%221490%22%20cy%3D%22302%22%20r%3D%2254%22%20fill%3D%22%23EAF3F4%22%20fill-opacity%3D%220.97%22%2F%3E%0A%3Ccircle%20cx%3D%221490%22%20cy%3D%22302%22%20r%3D%2262.6%22%20fill%3D%22none%22%20stroke%3D%22%23E4EDEF%22%20stroke-opacity%3D%220.20%22%20stroke-width%3D%221.4%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20447%20L%2020%20448.6%20L%2040%20448.6%20L%2060%20445.6%20L%2080%20439.9%20L%20100%20432.3%20L%20120%20423.4%20L%20140%20414.3%20L%20160%20405.7%20L%20180%20398.2%20L%20200%20392.2%20L%20220%20387.8%20L%20240%20384.9%20L%20260%20383%20L%20280%20382%20L%20300%20381.4%20L%20320%20381.1%20L%20340%20381%20L%20360%20381.2%20L%20380%20382.3%20L%20400%20384.5%20L%20420%20388.4%20L%20440%20394.2%20L%20460%20402.1%20L%20480%20411.9%20L%20500.00000000000006%20423.1%20L%20520%20435%20L%20540%20446.6%20L%20560%20456.9%20L%20580%20464.8%20L%20600%20469.6%20L%20620%20470.9%20L%20640%20468.5%20L%20660%20462.7%20L%20680%20454.2%20L%20700%20444%20L%20720%20433.1%20L%20740%20422.5%20L%20760%20413.2%20L%20780%20405.6%20L%20800%20400.1%20L%20820%20396.5%20L%20840%20394.3%20L%20860%20392.9%20L%20880%20391.4%20L%20900%20389.2%20L%20920%20385.7%20L%20940%20380.6%20L%20960%20373.9%20L%20979.9999999999999%20366.2%20L%201000.0000000000001%20358%20L%201020%20350.2%20L%201040%20343.5%20L%201060%20338.7%20L%201080%20336.4%20L%201100%20336.7%20L%201120%20339.5%20L%201140%20344.5%20L%201160%20350.9%20L%201180%20358%20L%201200%20365.1%20L%201220%20371.5%20L%201240%20376.7%20L%201260%20380.6%20L%201280%20383.2%20L%201300%20384.7%20L%201320%20385.5%20L%201340%20386.1%20L%201360%20386.6%20L%201380%20387.2%20L%201400%20387.8%20L%201420%20388.2%20L%201440%20387.8%20L%201460%20386.1%20L%201480%20382.6%20L%201500%20377%20L%201520%20369.1%20L%201540%20359.1%20L%201560%20347.5%20L%201580%20335.3%20L%201600%20323.3%20L%201620%20312.7%20L%201640%20304.5%20L%201660%20299.5%20L%201680%20298.1%20L%201700%20300.3%20L%201720%20305.9%20L%201740%20314%20L%201760%20323.8%20L%201780%20334.1%20L%201800%20343.9%20L%201820%20352.4%20L%201840%20358.9%20L%201860%20363.4%20L%201880%20365.8%20L%201900%20366.8%20L%201920%20367.1%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23m0)%22%20opacity%3D%220.9%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20447%20L%2020%20448.6%20L%2040%20448.6%20L%2060%20445.6%20L%2080%20439.9%20L%20100%20432.3%20L%20120%20423.4%20L%20140%20414.3%20L%20160%20405.7%20L%20180%20398.2%20L%20200%20392.2%20L%20220%20387.8%20L%20240%20384.9%20L%20260%20383%20L%20280%20382%20L%20300%20381.4%20L%20320%20381.1%20L%20340%20381%20L%20360%20381.2%20L%20380%20382.3%20L%20400%20384.5%20L%20420%20388.4%20L%20440%20394.2%20L%20460%20402.1%20L%20480%20411.9%20L%20500.00000000000006%20423.1%20L%20520%20435%20L%20540%20446.6%20L%20560%20456.9%20L%20580%20464.8%20L%20600%20469.6%20L%20620%20470.9%20L%20640%20468.5%20L%20660%20462.7%20L%20680%20454.2%20L%20700%20444%20L%20720%20433.1%20L%20740%20422.5%20L%20760%20413.2%20L%20780%20405.6%20L%20800%20400.1%20L%20820%20396.5%20L%20840%20394.3%20L%20860%20392.9%20L%20880%20391.4%20L%20900%20389.2%20L%20920%20385.7%20L%20940%20380.6%20L%20960%20373.9%20L%20979.9999999999999%20366.2%20L%201000.0000000000001%20358%20L%201020%20350.2%20L%201040%20343.5%20L%201060%20338.7%20L%201080%20336.4%20L%201100%20336.7%20L%201120%20339.5%20L%201140%20344.5%20L%201160%20350.9%20L%201180%20358%20L%201200%20365.1%20L%201220%20371.5%20L%201240%20376.7%20L%201260%20380.6%20L%201280%20383.2%20L%201300%20384.7%20L%201320%20385.5%20L%201340%20386.1%20L%201360%20386.6%20L%201380%20387.2%20L%201400%20387.8%20L%201420%20388.2%20L%201440%20387.8%20L%201460%20386.1%20L%201480%20382.6%20L%201500%20377%20L%201520%20369.1%20L%201540%20359.1%20L%201560%20347.5%20L%201580%20335.3%20L%201600%20323.3%20L%201620%20312.7%20L%201640%20304.5%20L%201660%20299.5%20L%201680%20298.1%20L%201700%20300.3%20L%201720%20305.9%20L%201740%20314%20L%201760%20323.8%20L%201780%20334.1%20L%201800%20343.9%20L%201820%20352.4%20L%201840%20358.9%20L%201860%20363.4%20L%201880%20365.8%20L%201900%20366.8%20L%201920%20367.1%22%20fill%3D%22none%22%20stroke%3D%22%23AFC3C9%22%20stroke-opacity%3D%220.16%22%20stroke-width%3D%221.6%22%2F%3E%0A%3Cellipse%20cx%3D%22960%22%20cy%3D%22612%22%20rx%3D%22900%22%20ry%3D%2262%22%20fill%3D%22%23E4EDF0%22%20fill-opacity%3D%220.13%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20644.7%20L%2020%20641.8%20L%2040%20638.4%20L%2060%20635.7%20L%2080%20633.6%20L%20100%20631.8%20L%20120%20630%20L%20140%20627.4%20L%20160%20623.7%20L%20180%20618.3%20L%20200%20611.1%20L%20220%20602.2%20L%20240%20592%20L%20260%20581.1%20L%20280%20570.4%20L%20300%20560.9%20L%20320%20553.5%20L%20340%20548.9%20L%20360%20547.6%20L%20380%20549.8%20L%20400%20555.2%20L%20420%20563.4%20L%20440%20573.5%20L%20460%20584.6%20L%20480%20595.8%20L%20500.00000000000006%20606.2%20L%20520%20615.3%20L%20540%20622.6%20L%20560%20628%20L%20580%20631.8%20L%20600%20634.2%20L%20620%20635.7%20L%20640%20636.7%20L%20660%20637.5%20L%20680%20638.4%20L%20700%20639.2%20L%20720%20639.9%20L%20740%20640.1%20L%20760%20639.4%20L%20780%20637.7%20L%20800%20634.6%20L%20820%20630.2%20L%20840%20624.8%20L%20860%20618.7%20L%20880%20612.5%20L%20900%20606.9%20L%20920%20602.4%20L%20940%20599.5%20L%20960%20598.6%20L%20979.9999999999999%20599.8%20L%201000.0000000000001%20602.7%20L%201020%20607%20L%201040%20612.2%20L%201060%20617.6%20L%201080%20622.7%20L%201100%20627.1%20L%201120%20630.5%20L%201140%20633.2%20L%201160%20635.4%20L%201180%20637.5%20L%201200%20640.3%20L%201220%20644.2%20L%201240%20649.7%20L%201260%20656.9%20L%201280%20665.9%20L%201300%20676.1%20L%201320%20686.9%20L%201340%20697.5%20L%201360%20706.8%20L%201380%20714.1%20L%201400%20718.6%20L%201420%20719.9%20L%201440%20717.8%20L%201460%20712.6%20L%201480%20704.8%20L%201500%20695.1%20L%201520%20684.6%20L%201540%20674%20L%201560%20664.2%20L%201580%20655.7%20L%201600%20648.9%20L%201620%20643.8%20L%201640%20640.2%20L%201660%20637.9%20L%201680%20636.5%20L%201700%20635.6%20L%201720%20634.9%20L%201740%20634.4%20L%201760%20634.1%20L%201780%20634.3%20L%201800%20635.3%20L%201820%20637.2%20L%201840%20640.5%20L%201860%20645.2%20L%201880%20651.1%20L%201900%20657.8%20L%201920%20663.2%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23m1)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20644.7%20L%2020%20641.8%20L%2040%20638.4%20L%2060%20635.7%20L%2080%20633.6%20L%20100%20631.8%20L%20120%20630%20L%20140%20627.4%20L%20160%20623.7%20L%20180%20618.3%20L%20200%20611.1%20L%20220%20602.2%20L%20240%20592%20L%20260%20581.1%20L%20280%20570.4%20L%20300%20560.9%20L%20320%20553.5%20L%20340%20548.9%20L%20360%20547.6%20L%20380%20549.8%20L%20400%20555.2%20L%20420%20563.4%20L%20440%20573.5%20L%20460%20584.6%20L%20480%20595.8%20L%20500.00000000000006%20606.2%20L%20520%20615.3%20L%20540%20622.6%20L%20560%20628%20L%20580%20631.8%20L%20600%20634.2%20L%20620%20635.7%20L%20640%20636.7%20L%20660%20637.5%20L%20680%20638.4%20L%20700%20639.2%20L%20720%20639.9%20L%20740%20640.1%20L%20760%20639.4%20L%20780%20637.7%20L%20800%20634.6%20L%20820%20630.2%20L%20840%20624.8%20L%20860%20618.7%20L%20880%20612.5%20L%20900%20606.9%20L%20920%20602.4%20L%20940%20599.5%20L%20960%20598.6%20L%20979.9999999999999%20599.8%20L%201000.0000000000001%20602.7%20L%201020%20607%20L%201040%20612.2%20L%201060%20617.6%20L%201080%20622.7%20L%201100%20627.1%20L%201120%20630.5%20L%201140%20633.2%20L%201160%20635.4%20L%201180%20637.5%20L%201200%20640.3%20L%201220%20644.2%20L%201240%20649.7%20L%201260%20656.9%20L%201280%20665.9%20L%201300%20676.1%20L%201320%20686.9%20L%201340%20697.5%20L%201360%20706.8%20L%201380%20714.1%20L%201400%20718.6%20L%201420%20719.9%20L%201440%20717.8%20L%201460%20712.6%20L%201480%20704.8%20L%201500%20695.1%20L%201520%20684.6%20L%201540%20674%20L%201560%20664.2%20L%201580%20655.7%20L%201600%20648.9%20L%201620%20643.8%20L%201640%20640.2%20L%201660%20637.9%20L%201680%20636.5%20L%201700%20635.6%20L%201720%20634.9%20L%201740%20634.4%20L%201760%20634.1%20L%201780%20634.3%20L%201800%20635.3%20L%201820%20637.2%20L%201840%20640.5%20L%201860%20645.2%20L%201880%20651.1%20L%201900%20657.8%20L%201920%20663.2%22%20fill%3D%22none%22%20stroke%3D%22%23B6C8CE%22%20stroke-opacity%3D%220.20%22%20stroke-width%3D%221.6%22%2F%3E%0A%3Cellipse%20cx%3D%22950%22%20cy%3D%22800%22%20rx%3D%22860%22%20ry%3D%2256%22%20fill%3D%22%23E4EDF0%22%20fill-opacity%3D%220.11%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20808.3%20L%2020%20808.1%20L%2040%20807.2%20L%2060%20805.3%20L%2080%20802.7%20L%20100%20799.6%20L%20120%20796.6%20L%20140%20794.2%20L%20160%20792.7%20L%20180%20792.4%20L%20200%20793.4%20L%20220%20795.6%20L%20240%20798.5%20L%20260%20801.8%20L%20280%20804.9%20L%20300%20807.3%20L%20320%20808.8%20L%20340%20809.3%20L%20360%20808.9%20L%20380%20807.9%20L%20400%20806.7%20L%20420%20806%20L%20440%20806.1%20L%20460%20807.4%20L%20480%20810%20L%20500.00000000000006%20813.7%20L%20520%20818.1%20L%20540%20822.7%20L%20560%20826.5%20L%20580%20828.9%20L%20600%20829.2%20L%20620%20827.1%20L%20640%20822.2%20L%20660%20815%20L%20680%20805.8%20L%20700%20795.5%20L%20720%20785%20L%20740%20775.3%20L%20760%20767.2%20L%20780%20761.3%20L%20800%20758%20L%20820%20757.3%20L%20840%20758.8%20L%20860%20762%20L%20880%20766.2%20L%20900%20770.7%20L%20920%20774.6%20L%20940%20777.6%20L%20960%20779.5%20L%20979.9999999999999%20780.1%20L%201000.0000000000001%20779.9%20L%201020%20779.1%20L%201040%20778.2%20L%201060%20777.8%20L%201080%20778.2%20L%201100%20779.5%20L%201120%20781.8%20L%201140%20784.6%20L%201160%20787.7%20L%201180%20790.5%20L%201200%20792.6%20L%201220%20793.5%20L%201240%20793.2%20L%201260%20791.6%20L%201280%20789%20L%201300%20785.7%20L%201320%20782.3%20L%201340%20779.2%20L%201360%20776.9%20L%201380%20775.6%20L%201400%20775.4%20L%201420%20775.9%20L%201440%20776.9%20L%201460%20777.7%20L%201480%20777.8%20L%201500%20776.8%20L%201520%20774.2%20L%201540%20770%20L%201560%20764.6%20L%201580%20758.3%20L%201600%20751.9%20L%201620%20746.2%20L%201640%20742.1%20L%201660%20740.3%20L%201680%20741.2%20L%201700%20745%20L%201720%20751.6%20L%201740%20760.3%20L%201760%20770.4%20L%201780%20780.9%20L%201800%20791%20L%201820%20799.8%20L%201840%20806.6%20L%201860%20811.1%20L%201880%20813.3%20L%201900%20813.4%20L%201920%20812.7%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23m2)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20808.3%20L%2020%20808.1%20L%2040%20807.2%20L%2060%20805.3%20L%2080%20802.7%20L%20100%20799.6%20L%20120%20796.6%20L%20140%20794.2%20L%20160%20792.7%20L%20180%20792.4%20L%20200%20793.4%20L%20220%20795.6%20L%20240%20798.5%20L%20260%20801.8%20L%20280%20804.9%20L%20300%20807.3%20L%20320%20808.8%20L%20340%20809.3%20L%20360%20808.9%20L%20380%20807.9%20L%20400%20806.7%20L%20420%20806%20L%20440%20806.1%20L%20460%20807.4%20L%20480%20810%20L%20500.00000000000006%20813.7%20L%20520%20818.1%20L%20540%20822.7%20L%20560%20826.5%20L%20580%20828.9%20L%20600%20829.2%20L%20620%20827.1%20L%20640%20822.2%20L%20660%20815%20L%20680%20805.8%20L%20700%20795.5%20L%20720%20785%20L%20740%20775.3%20L%20760%20767.2%20L%20780%20761.3%20L%20800%20758%20L%20820%20757.3%20L%20840%20758.8%20L%20860%20762%20L%20880%20766.2%20L%20900%20770.7%20L%20920%20774.6%20L%20940%20777.6%20L%20960%20779.5%20L%20979.9999999999999%20780.1%20L%201000.0000000000001%20779.9%20L%201020%20779.1%20L%201040%20778.2%20L%201060%20777.8%20L%201080%20778.2%20L%201100%20779.5%20L%201120%20781.8%20L%201140%20784.6%20L%201160%20787.7%20L%201180%20790.5%20L%201200%20792.6%20L%201220%20793.5%20L%201240%20793.2%20L%201260%20791.6%20L%201280%20789%20L%201300%20785.7%20L%201320%20782.3%20L%201340%20779.2%20L%201360%20776.9%20L%201380%20775.6%20L%201400%20775.4%20L%201420%20775.9%20L%201440%20776.9%20L%201460%20777.7%20L%201480%20777.8%20L%201500%20776.8%20L%201520%20774.2%20L%201540%20770%20L%201560%20764.6%20L%201580%20758.3%20L%201600%20751.9%20L%201620%20746.2%20L%201640%20742.1%20L%201660%20740.3%20L%201680%20741.2%20L%201700%20745%20L%201720%20751.6%20L%201740%20760.3%20L%201760%20770.4%20L%201780%20780.9%20L%201800%20791%20L%201820%20799.8%20L%201840%20806.6%20L%201860%20811.1%20L%201880%20813.3%20L%201900%20813.4%20L%201920%20812.7%22%20fill%3D%22none%22%20stroke%3D%22%23C2D2D6%22%20stroke-opacity%3D%220.26%22%20stroke-width%3D%221.8%22%2F%3E%0A%3Crect%20x%3D%220%22%20y%3D%22908%22%20width%3D%221920%22%20height%3D%22292%22%20fill%3D%22url(%23water)%22%2F%3E%0A%3Cellipse%20cx%3D%22960%22%20cy%3D%22914%22%20rx%3D%22980%22%20ry%3D%2230%22%20fill%3D%22%23E4EDF0%22%20opacity%3D%220.09%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Cpath%20d%3D%22M%201450%20908%20L%201530%20908%20L%201556%201200%20L%201424%201200%20Z%22%20fill%3D%22url(%23shaft)%22%20opacity%3D%220.78%22%2F%3E%0A%3Cellipse%20cx%3D%221414.7%22%20cy%3D%22920%22%20rx%3D%2213.6%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.7%22%2F%3E%0A%3Cellipse%20cx%3D%221423.2%22%20cy%3D%22940.4%22%20rx%3D%2220.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.6%22%2F%3E%0A%3Cellipse%20cx%3D%221573.9%22%20cy%3D%22938.6%22%20rx%3D%2216.7%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.6%22%2F%3E%0A%3Cellipse%20cx%3D%221415%22%20cy%3D%22960.5%22%20rx%3D%2224.7%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.5%22%2F%3E%0A%3Cellipse%20cx%3D%221498%22%20cy%3D%22959.5%22%20rx%3D%2220.4%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.5%22%2F%3E%0A%3Cellipse%20cx%3D%221583.7%22%20cy%3D%22960.8%22%20rx%3D%2223.1%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.5%22%2F%3E%0A%3Cellipse%20cx%3D%221432.6%22%20cy%3D%22990.6%22%20rx%3D%2218.6%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.4%22%2F%3E%0A%3Cellipse%20cx%3D%221464.7%22%20cy%3D%22993%22%20rx%3D%2230.2%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.4%22%2F%3E%0A%3Cellipse%20cx%3D%221512%22%20cy%3D%22994.5%22%20rx%3D%2218.3%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.4%22%2F%3E%0A%3Cellipse%20cx%3D%221583%22%20cy%3D%22993.7%22%20rx%3D%2229.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.4%22%2F%3E%0A%3Cellipse%20cx%3D%221409.7%22%20cy%3D%221030.4%22%20rx%3D%2231%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.32%22%2F%3E%0A%3Cellipse%20cx%3D%221473.6%22%20cy%3D%221029.8%22%20rx%3D%2227.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.32%22%2F%3E%0A%3Cellipse%20cx%3D%221502.2%22%20cy%3D%221027.6%22%20rx%3D%2233.1%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.32%22%2F%3E%0A%3Cellipse%20cx%3D%221523.5%22%20cy%3D%221025.7%22%20rx%3D%2224.2%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.32%22%2F%3E%0A%3Cellipse%20cx%3D%221588.5%22%20cy%3D%221025.9%22%20rx%3D%2234.4%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.32%22%2F%3E%0A%3Cellipse%20cx%3D%221432%22%20cy%3D%221069.8%22%20rx%3D%2238.5%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221431.4%22%20cy%3D%221067.8%22%20rx%3D%2228.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221483%22%20cy%3D%221067.8%22%20rx%3D%2236.7%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221518.8%22%20cy%3D%221069.8%22%20rx%3D%2232.6%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221520.5%22%20cy%3D%221072%22%20rx%3D%2233.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221577.2%22%20cy%3D%221072.3%22%20rx%3D%2235.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.25%22%2F%3E%0A%3Cellipse%20cx%3D%221413.6%22%20cy%3D%221115.7%22%20rx%3D%2229.6%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221467.2%22%20cy%3D%221117.6%22%20rx%3D%2243.4%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221459.8%22%20cy%3D%221119.9%22%20rx%3D%2224.7%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221493.5%22%20cy%3D%221120.4%22%20rx%3D%2243.6%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221540.9%22%20cy%3D%221118.8%22%20rx%3D%2228.7%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221531.4%22%20cy%3D%221116.4%22%20rx%3D%2242.4%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221573.6%22%20cy%3D%221115.5%22%20rx%3D%2233.4%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.19%22%2F%3E%0A%3Cellipse%20cx%3D%221416.5%22%20cy%3D%221173.7%22%20rx%3D%2240.8%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221422.2%22%20cy%3D%221174.5%22%20rx%3D%2240.9%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221485.2%22%20cy%3D%221173%22%20rx%3D%2244.5%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221485.8%22%20cy%3D%221170.6%22%20rx%3D%2236.3%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221500.9%22%20cy%3D%221169.5%22%20rx%3D%2246.9%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221561.7%22%20cy%3D%221170.7%22%20rx%3D%2231.1%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Cellipse%20cx%3D%221555.4%22%20cy%3D%221173.1%22%20rx%3D%2248.1%22%20ry%3D%222.8%22%20fill%3D%22%23DCE7E9%22%20opacity%3D%220.14%22%2F%3E%0A%3Crect%20x%3D%221424%22%20y%3D%221136%22%20width%3D%22132%22%20height%3D%229%22%20rx%3D%224%22%20fill%3D%22%23C9A46A%22%20opacity%3D%220.10%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Crect%20x%3D%22266%22%20y%3D%22952%22%20width%3D%2296%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23C6D2D6%22%20opacity%3D%220.18%22%2F%3E%0A%3Crect%20x%3D%22470%22%20y%3D%221000%22%20width%3D%22140%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23C6D2D6%22%20opacity%3D%220.13%22%2F%3E%0A%3Crect%20x%3D%22742%22%20y%3D%221046%22%20width%3D%22188%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23C6D2D6%22%20opacity%3D%220.10%22%2F%3E%0A%3Crect%20x%3D%221408%22%20y%3D%221086%22%20width%3D%22164%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23C6D2D6%22%20opacity%3D%220.09%22%2F%3E%0A%3C!--%20%E5%AD%A4%E8%88%9F%EF%BC%9A%E8%88%B9%E4%BD%93%E6%9C%AC%E6%9D%A5%E5%B0%B1%E6%98%AF%E8%BF%91%E9%BB%91%EF%BC%8C%E5%8E%8B%E5%9C%A8%E8%BF%91%E9%BB%91%E6%B0%B4%E9%9D%A2%E4%B8%8A%E7%AD%89%E4%BA%8E%E9%9A%90%E5%BD%A2%E3%80%82%E5%85%88%E5%9C%A8%E5%AE%83%E8%83%8C%E5%90%8E%E9%93%BA%E4%B8%80%E5%B1%82%E8%A2%AB%E6%9C%88%E7%85%A7%E5%88%B0%E7%9A%84%0A%20%20%20%20%20%E6%B0%B4%E6%B1%BD%EF%BC%8C%E5%86%8D%E7%94%A8%E8%88%B9%E7%81%AF%E4%B8%8E%E7%81%AF%E5%BD%B1%E6%8A%8A%E8%88%B9%E7%9A%84%E4%BD%8D%E7%BD%AE%E4%BA%A4%E4%BB%A3%E6%B8%85%E6%A5%9A%E3%80%82%0A%20%20%20%20%202026-11-17%EF%BC%9A%E6%95%B4%E6%9D%A1%E8%88%B9%E6%94%BE%E5%A4%A7%20~35%25%EF%BC%8C%E8%88%B9%E7%81%AF%E4%B8%8E%E7%81%AF%E6%99%95%E5%8A%A0%E5%BC%BA%20%E2%80%94%E2%80%94%20%E7%94%A8%E6%88%B7%E5%8F%8D%E9%A6%88%22%E7%9C%8B%E4%B8%8D%E5%88%B0%E8%88%B9%E5%9C%A8%E5%93%AA%22%E3%80%82%0A%20%20%20%20%20%E8%88%B9%E4%BD%93%E5%8E%9F%E6%9C%AC%20w%3D78%2F1920%EF%BC%884%25%EF%BC%89%EF%BC%8C%E5%9C%A8%201280%20%E5%AE%BD%E7%9A%84%E7%AA%97%E5%8F%A3%E9%87%8C%E5%8F%AA%E6%9C%89%2052px%EF%BC%8C%E6%9A%97%E8%89%B2%E8%88%B9%E8%BA%AB%E8%AF%BB%E4%B8%8D%E5%87%BA%E6%9D%A5%EF%BC%9B%0A%20%20%20%20%20%E7%8E%B0%E5%9C%A8%20w%3D104%EF%BC%8C%E7%81%AF%20r%3D11%20%2B%20%E5%A4%96%E5%9C%88%2019%EF%BC%8C%E7%81%AF%E6%99%95%E5%8D%8A%E5%BE%84%2050%2Fopacity%200.42%E3%80%82%20--%3E%0A%3Cellipse%20cx%3D%221728%22%20cy%3D%22968%22%20rx%3D%22150%22%20ry%3D%2230%22%20fill%3D%22%23E4EDF0%22%20opacity%3D%220.20%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Cellipse%20cx%3D%221728%22%20cy%3D%22960%22%20rx%3D%22104%22%20ry%3D%2216%22%20fill%3D%22%23DDE9EB%22%20opacity%3D%220.12%22%20filter%3D%22url(%23soft)%22%2F%3E%0A%3Cg%20fill%3D%22%2304070A%22%3E%0A%20%20%3Cpath%20d%3D%22M%201676%20950%20Q%201728%20982%201780%20950%20Z%22%2F%3E%0A%20%20%3Crect%20x%3D%221700%22%20y%3D%22858%22%20width%3D%223.2%22%20height%3D%2292%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%201704%20864%20L%201704%20924%20L%201762%20924%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3Cellipse%20cx%3D%221728%22%20cy%3D%22968%22%20rx%3D%2270%22%20ry%3D%226%22%20fill%3D%22%2304070A%22%20opacity%3D%220.5%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3C!--%20%E7%81%AF%E6%99%95%EF%BC%9A0.60%20%E7%9A%84%E6%9A%96%E8%89%B2%E5%9C%A8%200.64%20%E5%AD%97%E5%BA%8A%E4%B8%8B%E5%8F%AA%E5%89%A9%20~36%25%EF%BC%8C%E6%89%80%E4%BB%A5%E9%9D%A0%E9%9D%A2%E7%A7%AF%E6%8D%A2%E5%AD%98%E5%9C%A8%E6%84%9F%20%E2%80%94%E2%80%94%20%E5%8D%8A%E5%BE%84%E5%86%8D%E6%94%BE%E4%B8%80%E6%A1%A3%EF%BC%8866%E2%86%9290%EF%BC%89%EF%BC%8C%0A%20%20%20%20%20%E6%A0%B8%E5%BF%83%E4%BA%AE%E5%BA%A6%E4%B8%8E%E7%81%AF%E6%9C%AC%E8%BA%AB%E7%9A%84%E5%B0%BA%E5%AF%B8%E9%83%BD%E4%B8%8D%E5%8A%A8%EF%BC%88%E7%94%A8%E6%88%B7%E9%80%89%E7%9A%84%E5%B0%B1%E6%98%AF%E8%BF%99%E4%B8%80%E6%A1%A3%EF%BC%89%E3%80%82%20--%3E%0A%3Cellipse%20cx%3D%221700%22%20cy%3D%22850%22%20rx%3D%2290%22%20ry%3D%2276%22%20fill%3D%22%23C9A46A%22%20opacity%3D%220.60%22%20filter%3D%22url(%23haze)%22%2F%3E%0A%3Ccircle%20cx%3D%221700%22%20cy%3D%22850%22%20r%3D%2213%22%20fill%3D%22%23F5DCA8%22%20fill-opacity%3D%221%22%2F%3E%0A%3Ccircle%20cx%3D%221700%22%20cy%3D%22850%22%20r%3D%2222%22%20fill%3D%22none%22%20stroke%3D%22%23E8C489%22%20stroke-opacity%3D%220.55%22%20stroke-width%3D%221.6%22%20filter%3D%22url(%23soft)%22%2F%3E%0A%3Cellipse%20cx%3D%221698%22%20cy%3D%22980%22%20rx%3D%2224%22%20ry%3D%223.4%22%20fill%3D%22%23E8C489%22%20opacity%3D%220.45%22%2F%3E%0A%3Cellipse%20cx%3D%221706%22%20cy%3D%221002%22%20rx%3D%2226%22%20ry%3D%223%22%20fill%3D%22%23C9A46A%22%20opacity%3D%220.24%22%2F%3E%0A%3Cellipse%20cx%3D%221694%22%20cy%3D%221028%22%20rx%3D%2232%22%20ry%3D%223%22%20fill%3D%22%23C9A46A%22%20opacity%3D%220.15%22%2F%3E%0A%3C%2Fsvg%3E");
}
/* 宣纸：同一层，换图与 scrim（0.16~0.28）。 */
html[data-songgrid-theme="on"] body:not([data-ds-dark-theme])::before {
  filter: none;
  background-image:
    linear-gradient(180deg, rgba(250, 248, 242, 0.26) 0%, rgba(250, 248, 242, 0.16) 42%, rgba(250, 248, 242, 0.28) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201080%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22soft40%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2240%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22soft70%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2270%22%2F%3E%3C%2Ffilter%3E%3ClinearGradient%20id%3D%22cg0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238FB4B8%22%20stop-opacity%3D%220.8%22%2F%3E%3Cstop%20offset%3D%220.55%22%20stop-color%3D%22%238FB4B8%22%20stop-opacity%3D%220.44000000000000006%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238FB4B8%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22cg1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235F949C%22%20stop-opacity%3D%220.85%22%2F%3E%3Cstop%20offset%3D%220.55%22%20stop-color%3D%22%235F949C%22%20stop-opacity%3D%220.4675%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235F949C%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22cg2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233E7A8C%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%220.55%22%20stop-color%3D%22%233E7A8C%22%20stop-opacity%3D%220.49500000000000005%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233E7A8C%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%22480%22%20cy%3D%22460%22%20rx%3D%22700%22%20ry%3D%2290%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.32%22%20filter%3D%22url(%23soft70)%22%2F%3E%3Cellipse%20cx%3D%221400%22%20cy%3D%22400%22%20rx%3D%22620%22%20ry%3D%2280%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.28%22%20filter%3D%22url(%23soft70)%22%2F%3E%3Cpath%20d%3D%22M%200%20421.2%20L%2020%20415.8%20L%2040%20408.0%20L%2060%20399.7%20L%2080%20391.8%20L%20100%20385.0%20L%20120%20379.7%20L%20140%20376.2%20L%20160%20374.2%20L%20180%20373.7%20L%20200%20374.0%20L%20220%20374.9%20L%20240%20376.0%20L%20260%20377.2%20L%20280%20378.5%20L%20300%20380.2%20L%20320%20382.7%20L%20340%20386.7%20L%20360%20392.5%20L%20380%20400.5%20L%20400%20410.8%20L%20420%20423.0%20L%20440%20436.5%20L%20460%20450.4%20L%20480%20463.6%20L%20500.00000000000006%20474.8%20L%20520%20483.1%20L%20540%20487.5%20L%20560%20487.7%20L%20580%20483.5%20L%20600%20475.3%20L%20620%20464.0%20L%20640%20450.6%20L%20660%20436.4%20L%20680%20422.5%20L%20700%20409.9%20L%20720%20399.3%20L%20740%20391.0%20L%20760%20384.9%20L%20780%20380.7%20L%20800%20377.8%20L%20820%20375.3%20L%20840%20372.6%20L%20860%20369.3%20L%20880%20365.1%20L%20900%20360.0%20L%20920%20354.5%20L%20940%20349.1%20L%20960%20344.4%20L%20979.9999999999999%20341.2%20L%201000.0000000000001%20340.0%20L%201020%20341.1%20L%201040%20344.4%20L%201060%20349.8%20L%201080%20356.5%20L%201100%20363.9%20L%201120%20371.1%20L%201140%20377.5%20L%201160%20382.5%20L%201180%20385.9%20L%201200%20387.4%20L%201220%20387.5%20L%201240%20386.4%20L%201260%20384.7%20L%201280%20382.9%20L%201300%20381.1%20L%201320%20379.5%20L%201340%20378.0%20L%201360%20376.2%20L%201380%20373.5%20L%201400%20369.3%20L%201420%20363.2%20L%201440%20354.7%20L%201460%20343.9%20L%201480%20331.0%20L%201500%20316.8%20L%201520%20302.2%20L%201540%20288.5%20L%201560%20276.8%20L%201580%20268.2%20L%201600%20263.6%20L%201620%20263.4%20L%201640%20267.6%20L%201660%20275.8%20L%201680%20287.1%20L%201700%20300.5%20L%201720%20314.7%20L%201740%20328.6%20L%201760%20341.1%20L%201780%20351.6%20L%201800%20359.8%20L%201820%20365.7%20L%201840%20369.7%20L%201860%20372.5%20L%201880%20374.7%20L%201900%20376.9%20L%201920%20378.7%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23cg0)%22%2F%3E%3Cpath%20d%3D%22M%200%20443.4%20L%2020%20445.3%20L%2040%20448.8%20L%2060%20453.5%20L%2080%20458.4%20L%20100%20463.0%20L%20120%20466.8%20L%20140%20469.7%20L%20160%20471.8%20L%20180%20473.6%20L%20200%20475.5%20L%20220%20477.9%20L%20240%20481.1%20L%20260%20485.1%20L%20280%20489.7%20L%20300%20494.5%20L%20320%20498.7%20L%20340%20501.6%20L%20360%20502.5%20L%20380%20500.8%20L%20400%20496.3%20L%20420%20489.1%20L%20440%20479.8%20L%20460%20469.2%20L%20480%20458.4%20L%20500.00000000000006%20448.4%20L%20520%20440.2%20L%20540%20434.6%20L%20560%20431.8%20L%20580%20431.9%20L%20600%20434.3%20L%20620%20438.1%20L%20640%20442.3%20L%20660%20445.8%20L%20680%20447.7%20L%20700%20447.4%20L%20720%20444.6%20L%20740%20439.5%20L%20760%20432.8%20L%20780%20425.5%20L%20800%20418.6%20L%20820%20413.4%20L%20840%20410.7%20L%20860%20411.2%20L%20880%20415.2%20L%20900%20422.3%20L%20920%20432.0%20L%20940%20443.2%20L%20960%20454.8%20L%20979.9999999999999%20465.8%20L%201000.0000000000001%20475.2%20L%201020%20482.4%20L%201040%20486.9%20L%201060%20488.9%20L%201080%20488.8%20L%201100%20487.2%20L%201120%20484.6%20L%201140%20481.8%20L%201160%20479.2%20L%201180%20477.0%20L%201200%20475.2%20L%201220%20473.4%20L%201240%20471.4%20L%201260%20468.5%20L%201280%20464.6%20L%201300%20459.3%20L%201320%20452.8%20L%201340%20445.6%20L%201360%20438.3%20L%201380%20431.8%20L%201400%20427.0%20L%201420%20424.8%20L%201440%20425.7%20L%201460%20430.0%20L%201480%20437.3%20L%201500%20447.3%20L%201520%20458.9%20L%201540%20471.0%20L%201560%20482.4%20L%201580%20492.1%20L%201600%20499.4%20L%201620%20503.9%20L%201640%20505.6%20L%201660%20505.1%20L%201680%20503.2%20L%201700%20501.0%20L%201720%20499.5%20L%201740%20499.6%20L%201760%20501.8%20L%201780%20506.4%20L%201800%20513.1%20L%201820%20521.1%20L%201840%20529.5%20L%201860%20537.3%20L%201880%20543.2%20L%201900%20546.5%20L%201920%20547.4%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23cg1)%22%2F%3E%3Cpath%20d%3D%22M%200%20578.9%20L%2020%20582.7%20L%2040%20586.7%20L%2060%20589.4%20L%2080%20591.6%20L%20100%20593.8%20L%20120%20596.3%20L%20140%20599.0%20L%20160%20601.5%20L%20180%20603.3%20L%20200%20603.8%20L%20220%20602.4%20L%20240%20598.7%20L%20260%20592.8%20L%20280%20584.9%20L%20300%20575.7%20L%20320%20566.1%20L%20340%20557.1%20L%20360%20549.8%20L%20380%20544.9%20L%20400%20542.8%20L%20420%20543.7%20L%20440%20547.2%20L%20460%20552.7%20L%20480%20559.3%20L%20500.00000000000006%20566.1%20L%20520%20572.3%20L%20540%20577.4%20L%20560%20581.1%20L%20580%20583.9%20L%20600%20586.2%20L%20620%20588.9%20L%20640%20593.0%20L%20660%20599.5%20L%20680%20608.9%20L%20700%20621.4%20L%20720%20636.9%20L%20740%20654.5%20L%20760%20673.0%20L%20780%20690.9%20L%20800%20706.7%20L%20820%20718.8%20L%20840%20726.2%20L%20860%20728.2%20L%20880%20724.6%20L%20900%20715.9%20L%20920%20703.2%20L%20940%20687.7%20L%20960%20671.0%20L%20979.9999999999999%20654.4%20L%201000.0000000000001%20639.2%20L%201020%20626.4%20L%201040%20616.3%20L%201060%20608.9%20L%201080%20604.0%20L%201100%20600.8%20L%201120%20598.7%20L%201140%20597.1%20L%201160%20595.6%20L%201180%20593.9%20L%201200%20592.3%20L%201220%20591.2%20L%201240%20591.2%20L%201260%20592.7%20L%201280%20596.3%20L%201300%20602.0%20L%201320%20609.9%20L%201340%20619.3%20L%201360%20629.5%20L%201380%20639.4%20L%201400%20648.1%20L%201420%20654.5%20L%201440%20657.9%20L%201460%20658.1%20L%201480%20655.1%20L%201500%20649.5%20L%201520%20642.1%20L%201540%20633.9%20L%201560%20625.9%20L%201580%20619.1%20L%201600%20614.0%20L%201620%20610.7%20L%201640%20608.8%20L%201660%20607.8%20L%201680%20606.6%20L%201700%20604.1%20L%201720%20599.3%20L%201740%20591.7%20L%201760%20580.8%20L%201780%20567.0%20L%201800%20550.9%20L%201820%20533.7%20L%201840%20516.9%20L%201860%20501.9%20L%201880%20490.3%20L%201900%20483.0%20L%201920%20479.9%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23cg2)%22%2F%3E%3C%2Fsvg%3E");
}
/* 只把 _frame 做透明不够：窗口窄的时候，宿主的布局列（_centerCol 等）自己会画一层
   不透明的底色 rgb(16,21,26)，正好压在 body::before 之上、字床之下 —— 山水被它盖住，
   窗口里还是"什么都没有"。实测 chain：kiGsTW_root(0.60) < mainPanel < centerCol(rgb 16,21,26)。
   所以把框架的直接子列一并做透明；侧栏的透出度由 --dsw-specific-sidebar-fill 控制，不受影响。 */
html[data-songgrid-theme="on"] [class*="_frame"],
html[data-songgrid-theme="on"] [class*="_frame"] > * { background-color: transparent !important; }
/* 中间容器在部分宿主版本里还带一层实心纸色（空会话 tab host 尤甚），画在 frame 之上、
   字床之下 —— 多层半透明相乘之后主区域就完全不透了（issue #1 第 3 条）。
   这几类中间层一律做透明，只保留对话根那一层的浓度。 */
html[data-songgrid-theme="on"] body [class*="_emptyTabHost"],
html[data-songgrid-theme="on"] body [class*="_centerCol"] { background-color: transparent !important; }

html[data-songgrid-theme="on"] body [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(247, 245, 239, 0.84) !important;
}
html[data-songgrid-theme="on"] body[data-ds-dark-theme] [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(12, 16, 21, 0.64) !important;
}
/* 新增 3 套浅色变体背景与对话区字床（占位 URL 由 replace-uris.mjs 注入） */
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-zhusu"] body:not([data-ds-dark-theme])::before {
  filter: none;
  background-image:
    linear-gradient(180deg, rgba(243, 246, 242, 0.28) 0%, rgba(243, 246, 242, 0.16) 42%, rgba(243, 246, 242, 0.30) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201080%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22bmBlur%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2256%22%2F%3E%3C%2Ffilter%3E%3ClinearGradient%20id%3D%22bm0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239EB7A6%22%20stop-opacity%3D%220.62%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%239EB7A6%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%239EB7A6%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22bm1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236E9882%22%20stop-opacity%3D%220.68%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%236E9882%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236E9882%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22bm2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23467560%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%23467560%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23467560%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%22600%22%20cy%3D%22480%22%20rx%3D%22680%22%20ry%3D%2286%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.34%22%20filter%3D%22url(%23bmBlur)%22%2F%3E%3Cellipse%20cx%3D%221360%22%20cy%3D%22420%22%20rx%3D%22560%22%20ry%3D%2274%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.28%22%20filter%3D%22url(%23bmBlur)%22%2F%3E%3Cpath%20d%3D%22M%200%20490.5%20L%2030%20495.4%20L%2060%20497.8%20L%2090%20494.5%20L%20120%20486.6%20L%20150%20476.5%20L%20180%20466.9%20L%20210%20460%20L%20240%20456.8%20L%20270%20456.6%20L%20300%20457.8%20L%20330%20457.9%20L%20360%20454.9%20L%20390%20448%20L%20420%20437.8%20L%20450%20426.2%20L%20480%20415.6%20L%20510%20408.4%20L%20540%20405.9%20L%20570%20408.1%20L%20600%20414%20L%20630%20421.4%20L%20660%20428.5%20L%20690%20434%20L%20720%20437.6%20L%20750%20439.9%20L%20780%20441.8%20L%20810%20444.1%20L%20840%20446.9%20L%20870%20449.3%20L%20900%20449.9%20L%20930%20447.1%20L%20960%20440%20L%20990%20429%20L%201020%20415.7%20L%201050%20402.6%20L%201080%20392.4%20L%201110%20387.3%20L%201140%20388%20L%201170%20393.6%20L%201200%20402.1%20L%201230%20410.6%20L%201260%20416.8%20L%201290%20419.2%20L%201320%20418.1%20L%201350%20415.1%20L%201380%20412.5%20L%201410%20412.5%20L%201440%20416.3%20L%201470%20423.9%20L%201500%20433.7%20L%201530%20443.6%20L%201560%20451.4%20L%201590%20455.5%20L%201620%20455.6%20L%201650%20452.5%20L%201680%20447.7%20L%201710%20443%20L%201740%20439.3%20L%201770%20436.9%20L%201800%20435.1%20L%201830%20432.8%20L%201860%20429.4%20L%201890%20424.7%20L%201920%20420.7%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23bm0)%22%2F%3E%3Cpath%20d%3D%22M%200%20560.5%20L%2030%20557%20L%2060%20553.7%20L%2090%20551.3%20L%20120%20547.7%20L%20150%20540.7%20L%20180%20529.3%20L%20210%20513.9%20L%20240%20496.9%20L%20270%20481.6%20L%20300%20471.3%20L%20330%20468.7%20L%20360%20474.6%20L%20390%20487.7%20L%20420%20505.3%20L%20450%20524%20L%20480%20540.5%20L%20510%20552.9%20L%20540%20560.5%20L%20570%20564.2%20L%20600%20565.5%20L%20630%20565.7%20L%20660%20565.7%20L%20690%20565.1%20L%20720%20563.1%20L%20750%20558.4%20L%20780%20550.6%20L%20810%20540.2%20L%20840%20528.9%20L%20870%20519%20L%20900%20513.1%20L%20930%20512.8%20L%20960%20518%20L%20990%20527.6%20L%201020%20539.1%20L%201050%20550.1%20L%201080%20558.7%20L%201110%20564.5%20L%201140%20568.4%20L%201170%20572.6%20L%201200%20579.4%20L%201230%20590.3%20L%201260%20605.1%20L%201290%20622.4%20L%201320%20638.8%20L%201350%20651%20L%201380%20656.3%20L%201410%20653.4%20L%201440%20642.8%20L%201470%20626.9%20L%201500%20608.9%20L%201530%20592.1%20L%201560%20578.8%20L%201590%20569.8%20L%201620%20564.8%20L%201650%20562.5%20L%201680%20561.8%20L%201710%20562%20L%201740%20563.2%20L%201770%20566.4%20L%201800%20572.7%20L%201830%20582.5%20L%201860%20595.3%20L%201890%20609.1%20L%201920%20619.2%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23bm1)%22%2F%3E%3Cpath%20d%3D%22M%200%20735.4%20L%2030%20743%20L%2060%20755.8%20L%2090%20771.3%20L%20120%20787.2%20L%20150%20800.2%20L%20180%20807.7%20L%20210%20807.8%20L%20240%20800.5%20L%20270%20787.7%20L%20300%20771.9%20L%20330%20756.2%20L%20360%20743%20L%20390%20733.6%20L%20420%20727.8%20L%20450%20724.9%20L%20480%20723.7%20L%20510%20723.5%20L%20540%20724.3%20L%20570%20726.9%20L%20600%20732.3%20L%20630%20741.1%20L%20660%20752.9%20L%20690%20766.4%20L%20720%20779.1%20L%20750%20788.4%20L%20780%20792.2%20L%20810%20789.5%20L%20840%20781%20L%20870%20768.7%20L%20900%20755.4%20L%20930%20743.5%20L%20960%20734.6%20L%20990%20728.7%20L%201020%20724.4%20L%201050%20719.6%20L%201080%20712.5%20L%201110%20701.8%20L%201140%20688.2%20L%201170%20673.5%20L%201200%20660.5%20L%201230%20652.1%20L%201260%20650.1%20L%201290%20654.9%20L%201320%20665.3%20L%201350%20678.9%20L%201380%20692.9%20L%201410%20705%20L%201440%20713.8%20L%201470%20719.3%20L%201500%20722.1%20L%201530%20723.3%20L%201560%20723.5%20L%201590%20722.7%20L%201620%20720%20L%201650%20714.4%20L%201680%20705.1%20L%201710%20692.4%20L%201740%20677.5%20L%201770%20662.9%20L%201800%20651.5%20L%201830%20645.8%20L%201860%20647.1%20L%201890%20655%20L%201920%20663.9%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23bm2)%22%2F%3E%3Cline%20x1%3D%221680%22%20y1%3D%221080%22%20x2%3D%221679.4%22%20y2%3D%22960%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2213%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cline%20x1%3D%221679.4%22%20y1%3D%22960%22%20x2%3D%221677.4%22%20y2%3D%22840%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2212.4%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221679.4%22%20cy%3D%22960%22%20rx%3D%2211.4%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221677.4%22%20y1%3D%22840%22%20x2%3D%221674.2%22%20y2%3D%22720%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2211.8%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221677.4%22%20cy%3D%22840%22%20rx%3D%2210.9%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221674.2%22%20y1%3D%22720%22%20x2%3D%221669.7%22%20y2%3D%22600%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2211.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221674.2%22%20cy%3D%22720%22%20rx%3D%2210.3%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221669.7%22%20y1%3D%22600%22%20x2%3D%221664%22%20y2%3D%22480%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2210.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221669.7%22%20cy%3D%22600%22%20rx%3D%229.8%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M%201669.7%20600%20Q%201627.4%20609.5%201590.1%20646%20Q%201640.3%20631.9%201669.7%20600%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201669.7%20600%20Q%201636.1%20590.8%201595.8%20602.6%20Q%201636.8%20611.5%201669.7%20600%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201669.7%20600%20Q%201645.7%20616.6%201631.6%20648.9%20Q%201659.4%20627.3%201669.7%20600%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221664%22%20y1%3D%22480%22%20x2%3D%221656.9%22%20y2%3D%22360%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221664%22%20cy%3D%22480%22%20rx%3D%229.2%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221656.9%22%20y1%3D%22360%22%20x2%3D%221648.5%22%20y2%3D%22240%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%229.4%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221656.9%22%20cy%3D%22360%22%20rx%3D%228.6%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M%201656.9%20360%20Q%201606.7%20373.2%201563.6%20418.3%20Q%201623.1%20399.3%201656.9%20360%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201656.9%20360%20Q%201616%20353.3%201569.7%20372.2%20Q%201619.4%20377.7%201656.9%20360%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201656.9%20360%20Q%201629.9%20339.4%201589.2%20335.4%20Q%201623%20358.4%201656.9%20360%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201656.9%20360%20Q%201634%20381.1%201623.9%20417.2%20Q%201650%20390.3%201656.9%20360%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221648.5%22%20y1%3D%22240%22%20x2%3D%221638.9%22%20y2%3D%22120%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%228.8%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221648.5%22%20cy%3D%22240%22%20rx%3D%228.1%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221638.9%22%20y1%3D%22120%22%20x2%3D%221628%22%20y2%3D%220%22%20stroke%3D%22%232D5F4B%22%20stroke-width%3D%228.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%221638.9%22%20cy%3D%22120%22%20rx%3D%227.5%22%20ry%3D%222.4%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M%201638.9%20120%20Q%201599.3%20120.5%201559%20146%20Q%201606.6%20142.9%201638.9%20120%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201638.9%20120%20Q%201609.9%20106.3%201571.6%20110.5%20Q%201607.3%20125.2%201638.9%20120%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201638.9%20120%20Q%201608.1%20138.3%201588.1%20176.5%20Q%201623.9%20152.5%201638.9%20120%20Z%22%20fill%3D%22%232D5F4B%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221785%22%20y1%3D%221080%22%20x2%3D%221784.4%22%20y2%3D%22945%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cline%20x1%3D%221784.4%22%20y1%3D%22945%22%20x2%3D%221782.8%22%20y2%3D%22810%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%228.5%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221784.4%22%20cy%3D%22945%22%20rx%3D%227.8%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221782.8%22%20y1%3D%22810%22%20x2%3D%221779.9%22%20y2%3D%22675%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%228.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221782.8%22%20cy%3D%22810%22%20rx%3D%227.5%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221779.9%22%20y1%3D%22675%22%20x2%3D%221776%22%20y2%3D%22540%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%227.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221779.9%22%20cy%3D%22675%22%20rx%3D%227%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221776%22%20y1%3D%22540%22%20x2%3D%221770.9%22%20y2%3D%22405%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%227.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221776%22%20cy%3D%22540%22%20rx%3D%226.5%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221770.9%22%20y1%3D%22405%22%20x2%3D%221764.8%22%20y2%3D%22270%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%226.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221770.9%22%20cy%3D%22405%22%20rx%3D%226.1%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201770.9%20405%20Q%201734.5%20409.9%201700.2%20438%20Q%201743.7%20429.7%201770.9%20405%20Z%22%20fill%3D%22%233B705A%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%201770.9%20405%20Q%201744.6%20390.2%201708.3%20391.7%20Q%201740.9%20407.8%201770.9%20405%20Z%22%20fill%3D%22%233B705A%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%201770.9%20405%20Q%201747%20418.1%201730.6%20446.7%20Q%201758.6%20429.4%201770.9%20405%20Z%22%20fill%3D%22%233B705A%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221764.8%22%20y1%3D%22270%22%20x2%3D%221757.4%22%20y2%3D%22135%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%226.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221764.8%22%20cy%3D%22270%22%20rx%3D%225.7%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%221757.4%22%20y1%3D%22135%22%20x2%3D%221749%22%20y2%3D%220%22%20stroke%3D%22%233B705A%22%20stroke-width%3D%225.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221757.4%22%20cy%3D%22135%22%20rx%3D%225.2%22%20ry%3D%222.4%22%20fill%3D%22%233B705A%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M%201757.4%20135%20Q%201718.2%20148.3%201686.2%20186.7%20Q%201732.6%20168.2%201757.4%20135%20Z%22%20fill%3D%22%233B705A%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%201757.4%20135%20Q%201724.2%20128.4%201685.8%20142.5%20Q%201726.3%20148.4%201757.4%20135%20Z%22%20fill%3D%22%233B705A%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221560%22%20y1%3D%221080%22%20x2%3D%221560.6%22%20y2%3D%22925.7%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cline%20x1%3D%221560.6%22%20y1%3D%22925.7%22%20x2%3D%221562.3%22%20y2%3D%22771.4%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%226.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221560.6%22%20cy%3D%22925.7%22%20rx%3D%226.1%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221562.3%22%20y1%3D%22771.4%22%20x2%3D%221565.1%22%20y2%3D%22617.1%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%226.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221562.3%22%20cy%3D%22771.4%22%20rx%3D%225.7%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221565.1%22%20y1%3D%22617.1%22%20x2%3D%221569.1%22%20y2%3D%22462.9%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%225.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221565.1%22%20cy%3D%22617.1%22%20rx%3D%225.2%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221569.1%22%20y1%3D%22462.9%22%20x2%3D%221574.3%22%20y2%3D%22308.6%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%225.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221569.1%22%20cy%3D%22462.9%22%20rx%3D%224.9%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%201569.1%20462.9%20Q%201593.2%20485.5%201632.1%20493.5%20Q%201601.8%20467.9%201569.1%20462.9%20Z%22%20fill%3D%22%2352826E%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%201569.1%20462.9%20Q%201578.8%20488.4%201604.9%20508.6%20Q%201591.6%20478.4%201569.1%20462.9%20Z%22%20fill%3D%22%2352826E%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%201569.1%20462.9%20Q%201589.6%20472.5%201616.7%20469.5%20Q%201591.5%20459.2%201569.1%20462.9%20Z%22%20fill%3D%22%2352826E%22%20opacity%3D%220.2%22%2F%3E%3Cline%20x1%3D%221574.3%22%20y1%3D%22308.6%22%20x2%3D%221580.6%22%20y2%3D%22154.3%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%224.9%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221574.3%22%20cy%3D%22308.6%22%20rx%3D%224.5%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%221580.6%22%20y1%3D%22154.3%22%20x2%3D%221588%22%20y2%3D%220%22%20stroke%3D%22%2352826E%22%20stroke-width%3D%224.5%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.24%22%2F%3E%3Cellipse%20cx%3D%221580.6%22%20cy%3D%22154.3%22%20rx%3D%224.1%22%20ry%3D%222.4%22%20fill%3D%22%2352826E%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%201580.6%20154.3%20Q%201609.8%20175%201652.9%20177.8%20Q%201616.4%20154.7%201580.6%20154.3%20Z%22%20fill%3D%22%2352826E%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%201580.6%20154.3%20Q%201594.6%20179.9%201625.2%20197.4%20Q%201606.7%20167.4%201580.6%20154.3%20Z%22%20fill%3D%22%2352826E%22%20opacity%3D%220.2%22%2F%3E%3Cline%20x1%3D%22170%22%20y1%3D%221080%22%20x2%3D%22171.1%22%20y2%3D%22900%22%20stroke%3D%22%23588470%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cline%20x1%3D%22171.1%22%20y1%3D%22900%22%20x2%3D%22174.4%22%20y2%3D%22720%22%20stroke%3D%22%23588470%22%20stroke-width%3D%227.4%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22171.1%22%20cy%3D%22900%22%20rx%3D%226.8%22%20ry%3D%222.4%22%20fill%3D%22%23588470%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%22174.4%22%20y1%3D%22720%22%20x2%3D%22180%22%20y2%3D%22540%22%20stroke%3D%22%23588470%22%20stroke-width%3D%226.9%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22174.4%22%20cy%3D%22720%22%20rx%3D%226.3%22%20ry%3D%222.4%22%20fill%3D%22%23588470%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%22180%22%20y1%3D%22540%22%20x2%3D%22187.8%22%20y2%3D%22360%22%20stroke%3D%22%23588470%22%20stroke-width%3D%226.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22180%22%20cy%3D%22540%22%20rx%3D%225.8%22%20ry%3D%222.4%22%20fill%3D%22%23588470%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%20180%20540%20Q%20215.8%20539.6%20252.3%20516.5%20Q%20209.2%20519.3%20180%20540%20Z%22%20fill%3D%22%23588470%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%20180%20540%20Q%20206.3%20554.8%20242.6%20553.3%20Q%20210%20537.2%20180%20540%20Z%22%20fill%3D%22%23588470%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%20180%20540%20Q%20202.6%20530.5%20219.8%20506.6%20Q%20193.2%20519.4%20180%20540%20Z%22%20fill%3D%22%23588470%22%20opacity%3D%220.2%22%2F%3E%3Cline%20x1%3D%22187.8%22%20y1%3D%22360%22%20x2%3D%22197.8%22%20y2%3D%22180%22%20stroke%3D%22%23588470%22%20stroke-width%3D%225.8%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22187.8%22%20cy%3D%22360%22%20rx%3D%225.3%22%20ry%3D%222.4%22%20fill%3D%22%23588470%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%22197.8%22%20y1%3D%22180%22%20x2%3D%22210%22%20y2%3D%220%22%20stroke%3D%22%23588470%22%20stroke-width%3D%225.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22197.8%22%20cy%3D%22180%22%20rx%3D%224.8%22%20ry%3D%222.4%22%20fill%3D%22%23588470%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M%20197.8%20180%20Q%20229.3%20174%20257.8%20148.1%20Q%20220.3%20157.2%20197.8%20180%20Z%22%20fill%3D%22%23588470%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M%20197.8%20180%20Q%20223.2%20189.9%20255.6%20184%20Q%20224.4%20173.7%20197.8%20180%20Z%22%20fill%3D%22%23588470%22%20opacity%3D%220.2%22%2F%3E%3C%2Fsvg%3E");
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-ouhe"] body:not([data-ds-dark-theme])::before {
  filter: none;
  background-image:
    linear-gradient(180deg, rgba(247, 243, 245, 0.28) 0%, rgba(247, 243, 245, 0.16) 42%, rgba(247, 243, 245, 0.30) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201080%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22lmBlur%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2254%22%2F%3E%3C%2Ffilter%3E%3CradialGradient%20id%3D%22lmGlow%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23F7DFDF%22%20stop-opacity%3D%220.58%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23F7DFDF%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22lm0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23C5AEBD%22%20stop-opacity%3D%220.68%22%2F%3E%3Cstop%20offset%3D%220.58%22%20stop-color%3D%22%23C5AEBD%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23C5AEBD%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22lm1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23A484A0%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%220.58%22%20stop-color%3D%22%23A484A0%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23A484A0%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22lm2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%237B5B82%22%20stop-opacity%3D%220.68%22%2F%3E%3Cstop%20offset%3D%220.58%22%20stop-color%3D%22%237B5B82%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%237B5B82%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%221390%22%20cy%3D%22270%22%20rx%3D%22340%22%20ry%3D%22260%22%20fill%3D%22url(%23lmGlow)%22%2F%3E%3Ccircle%20cx%3D%221390%22%20cy%3D%22270%22%20r%3D%2256%22%20fill%3D%22%23FBF5F4%22%20fill-opacity%3D%220.62%22%2F%3E%3Cellipse%20cx%3D%22520%22%20cy%3D%22490%22%20rx%3D%22680%22%20ry%3D%2282%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.32%22%20filter%3D%22url(%23lmBlur)%22%2F%3E%3Cellipse%20cx%3D%221440%22%20cy%3D%22610%22%20rx%3D%22620%22%20ry%3D%2268%22%20fill%3D%22%23FFFFFF%22%20fill-opacity%3D%220.24%22%20filter%3D%22url(%23lmBlur)%22%2F%3E%3Cpath%20d%3D%22M%200%20489.4%20L%2030%20476.8%20L%2060%20460.8%20L%2090%20447.4%20L%20120%20437.7%20L%20150%20431.8%20L%20180%20428.5%20L%20210%20426.2%20L%20240%20423.4%20L%20270%20419.9%20L%20300%20415.9%20L%20330%20412.7%20L%20360%20411.6%20L%20390%20413.5%20L%20420%20418.7%20L%20450%20425.9%20L%20480%20433.6%20L%20510%20440%20L%20540%20443.6%20L%20570%20444.1%20L%20600%20442%20L%20630%20438.4%20L%20660%20434.7%20L%20690%20431.6%20L%20720%20429%20L%20750%20425.9%20L%20780%20420.7%20L%20810%20412.1%20L%20840%20399.6%20L%20870%20384.3%20L%20900%20368%20L%20930%20353.8%20L%20960%20344.6%20L%20990%20342.3%20L%201020%20347.5%20L%201050%20358.9%20L%201080%20374.3%20L%201110%20390.6%20L%201140%20405.1%20L%201170%20416.2%20L%201200%20423.4%20L%201230%20427.6%20L%201260%20430.2%20L%201290%20432.3%20L%201320%20434.9%20L%201350%20437.4%20L%201380%20439.1%20L%201410%20438.8%20L%201440%20435.5%20L%201470%20429.6%20L%201500%20421.8%20L%201530%20413.9%20L%201560%20407.9%20L%201590%20404.9%20L%201620%20405.6%20L%201650%20409.2%20L%201680%20414.4%20L%201710%20419.7%20L%201740%20423.9%20L%201770%20427%20L%201800%20429.8%20L%201830%20434.1%20L%201860%20441.3%20L%201890%20452.3%20L%201920%20462.6%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23lm0)%22%2F%3E%3Cpath%20d%3D%22M%200%20550.3%20L%2030%20548.7%20L%2060%20545.5%20L%2090%20540.2%20L%20120%20532.5%20L%20150%20522.9%20L%20180%20513.3%20L%20210%20506%20L%20240%20503.1%20L%20270%20505.9%20L%20300%20514.3%20L%20330%20526.7%20L%20360%20540.4%20L%20390%20552.6%20L%20420%20561.3%20L%20450%20565.9%20L%20480%20567%20L%20510%20566.9%20L%20540%20567.7%20L%20570%20571.3%20L%20600%20578.4%20L%20630%20587.9%20L%20660%20597.8%20L%20690%20605.4%20L%20720%20608.5%20L%20750%20605.9%20L%20780%20598.2%20L%20810%20587%20L%20840%20574.9%20L%20870%20564.1%20L%20900%20556.4%20L%20930%20552.1%20L%20960%20550.8%20L%20990%20551.1%20L%201020%20552.2%20L%201050%20553.5%20L%201080%20555.7%20L%201110%20559.5%20L%201140%20566.1%20L%201170%20575.8%20L%201200%20588%20L%201230%20600.8%20L%201260%20611.6%20L%201290%20617.7%20L%201320%20617.5%20L%201350%20610.5%20L%201380%20598.2%20L%201410%20583%20L%201440%20568%20L%201470%20555.8%20L%201500%20547.6%20L%201530%20543.3%20L%201560%20541.3%20L%201590%20539.3%20L%201620%20535.4%20L%201650%20528.6%20L%201680%20519.5%20L%201710%20509.8%20L%201740%20501.9%20L%201770%20498%20L%201800%20499.3%20L%201830%20505.8%20L%201860%20515.7%20L%201890%20527%20L%201920%20535.3%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23lm1)%22%2F%3E%3Cpath%20d%3D%22M%200%20718%20L%2030%20724.6%20L%2060%20735.3%20L%2090%20747.8%20L%20120%20760%20L%20150%20769.4%20L%20180%20773.9%20L%20210%20772.4%20L%20240%20765.3%20L%20270%20754.4%20L%20300%20742.1%20L%20330%20730.8%20L%20360%20722.1%20L%20390%20716.4%20L%20420%20712.5%20L%20450%20708.6%20L%20480%20702.8%20L%20510%20694%20L%20540%20682.2%20L%20570%20669%20L%20600%20657%20L%20630%20648.5%20L%20660%20645.5%20L%20690%20648.7%20L%20720%20657.1%20L%20750%20668.8%20L%20780%20681.2%20L%20810%20692.1%20L%20840%20700.3%20L%20870%20705.5%20L%20900%20708.2%20L%20930%20709.4%20L%20960%20709.8%20L%20990%20709.3%20L%201020%20707.3%20L%201050%20702.8%20L%201080%20695%20L%201110%20683.8%20L%201140%20670.2%20L%201170%20656.5%20L%201200%20645.3%20L%201230%20639%20L%201260%20639.1%20L%201290%20645.3%20L%201320%20656.2%20L%201350%20669.2%20L%201380%20681.5%20L%201410%20691.3%20L%201440%20697.6%20L%201470%20701.3%20L%201500%20704%20L%201530%20707.7%20L%201560%20714%20L%201590%20723.1%20L%201620%20734.1%20L%201650%20745%20L%201680%20753.3%20L%201710%20757.3%20L%201740%20756%20L%201770%20749.9%20L%201800%20740.7%20L%201830%20730.6%20L%201860%20721.7%20L%201890%20715%20L%201920%20711.5%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23lm2)%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22888%22%20width%3D%221920%22%20height%3D%22192%22%20fill%3D%22%23C9B3C4%22%20fill-opacity%3D%220.22%22%2F%3E%3Crect%20x%3D%22280%22%20y%3D%22922%22%20width%3D%22160%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.45%22%2F%3E%3Crect%20x%3D%22640%22%20y%3D%22956%22%20width%3D%22210%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.36%22%2F%3E%3Crect%20x%3D%221180%22%20y%3D%22938%22%20width%3D%22190%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.38%22%2F%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22968%22%20rx%3D%2268%22%20ry%3D%2216%22%20fill%3D%22%236F7A70%22%20opacity%3D%220.26%22%2F%3E%3Cellipse%20cx%3D%22430%22%20cy%3D%22996%22%20rx%3D%2252%22%20ry%3D%2213%22%20fill%3D%22%236F7A70%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%22220%22%20cy%3D%221008%22%20rx%3D%2244%22%20ry%3D%2210%22%20fill%3D%22%237D867B%22%20opacity%3D%220.18%22%2F%3E%3Cpath%20d%3D%22M%20358%20966%20Q%20354%20912%20368%20874%22%20fill%3D%22none%22%20stroke%3D%22%236F7A70%22%20stroke-width%3D%222.4%22%20opacity%3D%220.28%22%2F%3E%3Cellipse%20cx%3D%22370%22%20cy%3D%22866%22%20rx%3D%2214%22%20ry%3D%2220%22%20fill%3D%22%23B66B7A%22%20opacity%3D%220.36%22%2F%3E%3Cpath%20d%3D%22M%201580%20996%20Q%201586%20942%201572%20904%22%20fill%3D%22none%22%20stroke%3D%22%236F7A70%22%20stroke-width%3D%222%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%221570%22%20cy%3D%22898%22%20rx%3D%2211%22%20ry%3D%2216%22%20fill%3D%22%23B66B7A%22%20opacity%3D%220.30%22%2F%3E%3Cellipse%20cx%3D%221635%22%20cy%3D%22994%22%20rx%3D%2258%22%20ry%3D%2213%22%20fill%3D%22%236F7A70%22%20opacity%3D%220.20%22%2F%3E%3C%2Fsvg%3E");
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-juanbo"] body:not([data-ds-dark-theme])::before {
  filter: none;
  background-image:
    linear-gradient(180deg, rgba(246, 240, 228, 0.28) 0%, rgba(246, 240, 228, 0.16) 42%, rgba(246, 240, 228, 0.30) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201080%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22ssBlur%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2252%22%2F%3E%3C%2Ffilter%3E%3ClinearGradient%20id%3D%22ss0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23C8A986%22%20stop-opacity%3D%220.68%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%23C8A986%22%20stop-opacity%3D%220.34%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23C8A986%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22ss1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23A87A56%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%23A87A56%22%20stop-opacity%3D%220.36%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23A87A56%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22ss2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%237E5238%22%20stop-opacity%3D%220.76%22%2F%3E%3Cstop%20offset%3D%220.6%22%20stop-color%3D%22%237E5238%22%20stop-opacity%3D%220.38%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%237E5238%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22ssSun%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23D89A60%22%20stop-opacity%3D%220.32%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23D89A60%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%22420%22%20cy%3D%22280%22%20rx%3D%22460%22%20ry%3D%22260%22%20fill%3D%22url(%23ssSun)%22%2F%3E%3Cellipse%20cx%3D%22960%22%20cy%3D%22450%22%20rx%3D%22820%22%20ry%3D%2280%22%20fill%3D%22%23FCF6EA%22%20fill-opacity%3D%220.36%22%20filter%3D%22url(%23ssBlur)%22%2F%3E%3Cpath%20d%3D%22M%200%20392.5%20L%2030%20385%20L%2060%20376.7%20L%2090%20371.4%20L%20120%20369.8%20L%20150%20370.9%20L%20180%20373.5%20L%20210%20376.2%20L%20240%20378.6%20L%20270%20381.1%20L%20300%20385.2%20L%20330%20392.7%20L%20360%20404.7%20L%20390%20421%20L%20420%20440%20L%20450%20458.4%20L%20480%20472.5%20L%20510%20479.2%20L%20540%20476.9%20L%20570%20465.7%20L%20600%20448%20L%20630%20427.4%20L%20660%20407.6%20L%20690%20391.6%20L%20720%20380.5%20L%20750%20374.1%20L%20780%20370.7%20L%20810%20368%20L%20840%20364.5%20L%20870%20359.7%20L%20900%20354.4%20L%20930%20350.3%20L%20960%20349%20L%20990%20351.9%20L%201020%20358.6%20L%201050%20367.9%20L%201080%20377.6%20L%201110%20385.3%20L%201140%20389.6%20L%201170%20389.9%20L%201200%20387.1%20L%201230%20382.8%20L%201260%20378.4%20L%201290%20374.9%20L%201320%20371.7%20L%201350%20367.4%20L%201380%20360.3%20L%201410%20348.6%20L%201440%20332.2%20L%201470%20312.4%20L%201500%20292.1%20L%201530%20275.2%20L%201560%20265%20L%201590%20264%20L%201620%20272.3%20L%201650%20288.3%20L%201680%20308.5%20L%201710%20329.2%20L%201740%20347.1%20L%201770%20360.4%20L%201800%20368.8%20L%201830%20373.6%20L%201860%20376.6%20L%201890%20379.5%20L%201920%20381.9%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23ss0)%22%2F%3E%3Cpath%20d%3D%22M%200%20392.5%20L%2030%20385%20L%2060%20376.7%20L%2090%20371.4%20L%20120%20369.8%20L%20150%20370.9%20L%20180%20373.5%20L%20210%20376.2%20L%20240%20378.6%20L%20270%20381.1%20L%20300%20385.2%20L%20330%20392.7%20L%20360%20404.7%20L%20390%20421%20L%20420%20440%20L%20450%20458.4%20L%20480%20472.5%20L%20510%20479.2%20L%20540%20476.9%20L%20570%20465.7%20L%20600%20448%20L%20630%20427.4%20L%20660%20407.6%20L%20690%20391.6%20L%20720%20380.5%20L%20750%20374.1%20L%20780%20370.7%20L%20810%20368%20L%20840%20364.5%20L%20870%20359.7%20L%20900%20354.4%20L%20930%20350.3%20L%20960%20349%20L%20990%20351.9%20L%201020%20358.6%20L%201050%20367.9%20L%201080%20377.6%20L%201110%20385.3%20L%201140%20389.6%20L%201170%20389.9%20L%201200%20387.1%20L%201230%20382.8%20L%201260%20378.4%20L%201290%20374.9%20L%201320%20371.7%20L%201350%20367.4%20L%201380%20360.3%20L%201410%20348.6%20L%201440%20332.2%20L%201470%20312.4%20L%201500%20292.1%20L%201530%20275.2%20L%201560%20265%20L%201590%20264%20L%201620%20272.3%20L%201650%20288.3%20L%201680%20308.5%20L%201710%20329.2%20L%201740%20347.1%20L%201770%20360.4%20L%201800%20368.8%20L%201830%20373.6%20L%201860%20376.6%20L%201890%20379.5%20L%201920%20381.9%22%20fill%3D%22none%22%20stroke%3D%22%238C6B4A%22%20stroke-opacity%3D%220.18%22%20stroke-width%3D%221.6%22%2F%3E%3Cellipse%20cx%3D%22620%22%20cy%3D%22640%22%20rx%3D%22700%22%20ry%3D%2270%22%20fill%3D%22%23FCF6EA%22%20fill-opacity%3D%220.30%22%20filter%3D%22url(%23ssBlur)%22%2F%3E%3Cpath%20d%3D%22M%200%20523.9%20L%2030%20522.9%20L%2060%20520.5%20L%2090%20517.4%20L%20120%20514.7%20L%20150%20512.5%20L%20180%20509.6%20L%20210%20503.9%20L%20240%20493.8%20L%20270%20478.1%20L%20300%20457.8%20L%20330%20435.4%20L%20360%20414.7%20L%20390%20399.8%20L%20420%20393.8%20L%20450%20397.8%20L%20480%20410.8%20L%20510%20429.7%20L%20540%20450.6%20L%20570%20469.8%20L%20600%20484.7%20L%20630%20494.4%20L%20660%20499.9%20L%20690%20503.3%20L%20720%20506.5%20L%20750%20510.7%20L%20780%20515.9%20L%20810%20520.8%20L%20840%20523.6%20L%20870%20522.8%20L%20900%20517.8%20L%20930%20509.3%20L%20960%20499.4%20L%20990%20490.6%20L%201020%20484.8%20L%201050%20483.2%20L%201080%20485.3%20L%201110%20489.6%20L%201140%20494.2%20L%201170%20497.5%20L%201200%20499.3%20L%201230%20500.7%20L%201260%20503.8%20L%201290%20510.8%20L%201320%20523.4%20L%201350%20541.4%20L%201380%20562.8%20L%201410%20584.1%20L%201440%20601.3%20L%201470%20610.7%20L%201500%20610.7%20L%201530%20601.7%20L%201560%20586%20L%201590%20567.3%20L%201620%20549.3%20L%201650%20535%20L%201680%20525.4%20L%201710%20520.2%20L%201740%20517.5%20L%201770%20515.5%20L%201800%20513%20L%201830%20509.6%20L%201860%20506.4%20L%201890%20505%20L%201920%20505.4%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23ss1)%22%2F%3E%3Cpath%20d%3D%22M%200%20523.9%20L%2030%20522.9%20L%2060%20520.5%20L%2090%20517.4%20L%20120%20514.7%20L%20150%20512.5%20L%20180%20509.6%20L%20210%20503.9%20L%20240%20493.8%20L%20270%20478.1%20L%20300%20457.8%20L%20330%20435.4%20L%20360%20414.7%20L%20390%20399.8%20L%20420%20393.8%20L%20450%20397.8%20L%20480%20410.8%20L%20510%20429.7%20L%20540%20450.6%20L%20570%20469.8%20L%20600%20484.7%20L%20630%20494.4%20L%20660%20499.9%20L%20690%20503.3%20L%20720%20506.5%20L%20750%20510.7%20L%20780%20515.9%20L%20810%20520.8%20L%20840%20523.6%20L%20870%20522.8%20L%20900%20517.8%20L%20930%20509.3%20L%20960%20499.4%20L%20990%20490.6%20L%201020%20484.8%20L%201050%20483.2%20L%201080%20485.3%20L%201110%20489.6%20L%201140%20494.2%20L%201170%20497.5%20L%201200%20499.3%20L%201230%20500.7%20L%201260%20503.8%20L%201290%20510.8%20L%201320%20523.4%20L%201350%20541.4%20L%201380%20562.8%20L%201410%20584.1%20L%201440%20601.3%20L%201470%20610.7%20L%201500%20610.7%20L%201530%20601.7%20L%201560%20586%20L%201590%20567.3%20L%201620%20549.3%20L%201650%20535%20L%201680%20525.4%20L%201710%20520.2%20L%201740%20517.5%20L%201770%20515.5%20L%201800%20513%20L%201830%20509.6%20L%201860%20506.4%20L%201890%20505%20L%201920%20505.4%22%20fill%3D%22none%22%20stroke%3D%22%236E4A30%22%20stroke-opacity%3D%220.22%22%20stroke-width%3D%221.8%22%2F%3E%3Cellipse%20cx%3D%221320%22%20cy%3D%22760%22%20rx%3D%22640%22%20ry%3D%2262%22%20fill%3D%22%23FCF6EA%22%20fill-opacity%3D%220.24%22%20filter%3D%22url(%23ssBlur)%22%2F%3E%3Cpath%20d%3D%22M%200%20709.9%20L%2030%20716%20L%2060%20722.4%20L%2090%20725%20L%20120%20722.5%20L%20150%20715.5%20L%20180%20705.4%20L%20210%20694.7%20L%20240%20685.8%20L%20270%20680%20L%20300%20677.7%20L%20330%20678%20L%20360%20679.7%20L%20390%20681.5%20L%20420%20683%20L%20450%20684.9%20L%20480%20688.3%20L%20510%20694.5%20L%20540%20704.3%20L%20570%20717.1%20L%20600%20730.8%20L%20630%20742.5%20L%20660%20749.2%20L%20690%20748.8%20L%20720%20740.7%20L%20750%20726.4%20L%20780%20708.6%20L%20810%20691%20L%20840%20676.7%20L%20870%20667.4%20L%20900%20663.1%20L%20930%20662.3%20L%20960%20662.5%20L%20990%20661.3%20L%201020%20657.5%20L%201050%20651%20L%201080%20643.4%20L%201110%20637%20L%201140%20634%20L%201170%20635.6%20L%201200%20641.8%20L%201230%20651.1%20L%201260%20661.2%20L%201290%20669.9%20L%201320%20675.5%20L%201350%20677.7%20L%201380%20677.4%20L%201410%20675.6%20L%201440%20673.7%20L%201470%20672.1%20L%201500%20670%20L%201530%20666.2%20L%201560%20659.1%20L%201590%20647.9%20L%201620%20632.9%20L%201650%20616.1%20L%201680%20600.6%20L%201710%20589.8%20L%201740%20586.4%20L%201770%20591.5%20L%201800%20604.3%20L%201830%20622.2%20L%201860%20641.7%20L%201890%20659.3%20L%201920%20670.5%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22url(%23ss2)%22%2F%3E%3Cpath%20d%3D%22M%200%20709.9%20L%2030%20716%20L%2060%20722.4%20L%2090%20725%20L%20120%20722.5%20L%20150%20715.5%20L%20180%20705.4%20L%20210%20694.7%20L%20240%20685.8%20L%20270%20680%20L%20300%20677.7%20L%20330%20678%20L%20360%20679.7%20L%20390%20681.5%20L%20420%20683%20L%20450%20684.9%20L%20480%20688.3%20L%20510%20694.5%20L%20540%20704.3%20L%20570%20717.1%20L%20600%20730.8%20L%20630%20742.5%20L%20660%20749.2%20L%20690%20748.8%20L%20720%20740.7%20L%20750%20726.4%20L%20780%20708.6%20L%20810%20691%20L%20840%20676.7%20L%20870%20667.4%20L%20900%20663.1%20L%20930%20662.3%20L%20960%20662.5%20L%20990%20661.3%20L%201020%20657.5%20L%201050%20651%20L%201080%20643.4%20L%201110%20637%20L%201140%20634%20L%201170%20635.6%20L%201200%20641.8%20L%201230%20651.1%20L%201260%20661.2%20L%201290%20669.9%20L%201320%20675.5%20L%201350%20677.7%20L%201380%20677.4%20L%201410%20675.6%20L%201440%20673.7%20L%201470%20672.1%20L%201500%20670%20L%201530%20666.2%20L%201560%20659.1%20L%201590%20647.9%20L%201620%20632.9%20L%201650%20616.1%20L%201680%20600.6%20L%201710%20589.8%20L%201740%20586.4%20L%201770%20591.5%20L%201800%20604.3%20L%201830%20622.2%20L%201860%20641.7%20L%201890%20659.3%20L%201920%20670.5%22%20fill%3D%22none%22%20stroke%3D%22%235A3924%22%20stroke-opacity%3D%220.24%22%20stroke-width%3D%221.8%22%2F%3E%3Cpath%20d%3D%22M%201362%20250%20Q%201372.8%20241.9%201380%20250%20Q%201387.2%20241.9%201398%20250%22%20fill%3D%22none%22%20stroke%3D%22%236B523E%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.58%22%2F%3E%3Cpath%20d%3D%22M%201413%20228%20Q%201422%20221.25%201428%20228%20Q%201434%20221.25%201443%20228%22%20fill%3D%22none%22%20stroke%3D%22%236B523E%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.58%22%2F%3E%3Cpath%20d%3D%22M%201457%20262%20Q%201464.8%20256.15%201470%20262%20Q%201475.2%20256.15%201483%20262%22%20fill%3D%22none%22%20stroke%3D%22%236B523E%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.58%22%2F%3E%3Cpath%20d%3D%22M%201504%20240%20Q%201510.6%20235.05%201515%20240%20Q%201519.4%20235.05%201526%20240%22%20fill%3D%22none%22%20stroke%3D%22%236B523E%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.58%22%2F%3E%3C%2Fsvg%3E");
}
/* 新增 3 套深色变体背景与对话区字床（不用 contrast()，保留暖灯与色相） */
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-songyan"] body[data-ds-dark-theme]::before {
  filter: brightness(1.15) saturate(1.30);
  background-image:
    linear-gradient(180deg, rgba(18, 15, 12, 0.62) 0%, rgba(18, 15, 12, 0.50) 45%, rgba(18, 15, 12, 0.62) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201200%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%0A%3Cfilter%20id%3D%22psHaze%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2224%22%2F%3E%3C%2Ffilter%3E%0A%3Cfilter%20id%3D%22psSoft%22%3E%3CfeGaussianBlur%20stdDeviation%3D%228%22%2F%3E%3C%2Ffilter%3E%0A%3CradialGradient%20id%3D%22psAmber%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23F7C97A%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%220.35%22%20stop-color%3D%22%23C98A3E%22%20stop-opacity%3D%220.32%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23C98A3E%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3CradialGradient%20id%3D%22psSkyGlow%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235B4630%22%20stop-opacity%3D%220.34%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23161411%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3ClinearGradient%20id%3D%22psM0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236A5844%22%20stop-opacity%3D%220.74%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%232E261E%22%20stop-opacity%3D%220.46%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22psM1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%234A3C2E%22%20stop-opacity%3D%220.88%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231D1712%22%20stop-opacity%3D%220.62%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22psM2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232E251D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230D0B09%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22psWater%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2318130E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23090706%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22%23120F0C%22%2F%3E%0A%3Cellipse%20cx%3D%221440%22%20cy%3D%22340%22%20rx%3D%22560%22%20ry%3D%22340%22%20fill%3D%22url(%23psSkyGlow)%22%2F%3E%0A%3Ccircle%20cx%3D%22547.1%22%20cy%3D%22261.8%22%20r%3D%221.4%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%221246.6%22%20cy%3D%22219.3%22%20r%3D%221.7%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22941.9%22%20cy%3D%2264.8%22%20r%3D%221.9%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22775.7%22%20cy%3D%2297.5%22%20r%3D%221.8%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22263.3%22%20cy%3D%22203.1%22%20r%3D%221.6%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22566.7%22%20cy%3D%22234.8%22%20r%3D%222.1%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%221055.2%22%20cy%3D%22177.4%22%20r%3D%221%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221104%22%20cy%3D%22110.9%22%20r%3D%221.7%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22255.4%22%20cy%3D%22395.2%22%20r%3D%221.4%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%221645.2%22%20cy%3D%22381.8%22%20r%3D%221.9%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221693.8%22%20cy%3D%22287.6%22%20r%3D%221.3%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221176.6%22%20cy%3D%22344.4%22%20r%3D%221.8%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221132.7%22%20cy%3D%22169%22%20r%3D%221.2%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221796.3%22%20cy%3D%22339.4%22%20r%3D%221.4%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22215.3%22%20cy%3D%22373.7%22%20r%3D%221.7%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22956.8%22%20cy%3D%22158%22%20r%3D%221.8%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22233%22%20cy%3D%22399.7%22%20r%3D%221.9%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22381.4%22%20cy%3D%22256.5%22%20r%3D%221.4%22%20fill%3D%22%23EFE2C8%22%20opacity%3D%220.4%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20466%20L%2030%20453.7%20L%2060%20435.8%20L%2090%20417.9%20L%20120%20402.6%20L%20150%20391.4%20L%20180%20384.4%20L%20210%20380.1%20L%20240%20376.5%20L%20270%20372.1%20L%20300%20366.3%20L%20330%20359.6%20L%20360%20353.4%20L%20390%20349.8%20L%20420%20350%20L%20450%20354.5%20L%20480%20362.2%20L%20510%20371.4%20L%20540%20379.9%20L%20570%20386%20L%20600%20388.9%20L%20630%20388.8%20L%20660%20386.8%20L%20690%20384.3%20L%20720%20382.1%20L%20750%20380%20L%20780%20377%20L%20810%20371.5%20L%20840%20361.9%20L%20870%20347.8%20L%20900%20330.2%20L%20930%20311.4%20L%20960%20294.8%20L%20990%20283.5%20L%201020%20280.1%20L%201050%20285.2%20L%201080%20297.5%20L%201110%20314.4%20L%201140%20332.3%20L%201170%20348.3%20L%201200%20360.4%20L%201230%20368.2%20L%201260%20372.7%20L%201290%20375.7%20L%201320%20378.7%20L%201350%20382.7%20L%201380%20387.4%20L%201410%20391.6%20L%201440%20393.8%20L%201470%20392.7%20L%201500%20388%20L%201530%20380.5%20L%201560%20372%20L%201590%20364.5%20L%201620%20359.8%20L%201650%20358.6%20L%201680%20360.4%20L%201710%20364%20L%201740%20367.8%20L%201770%20370.6%20L%201800%20372.3%20L%201830%20374.1%20L%201860%20377.8%20L%201890%20385.1%20L%201920%20392.8%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23psM0)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20466%20L%2030%20453.7%20L%2060%20435.8%20L%2090%20417.9%20L%20120%20402.6%20L%20150%20391.4%20L%20180%20384.4%20L%20210%20380.1%20L%20240%20376.5%20L%20270%20372.1%20L%20300%20366.3%20L%20330%20359.6%20L%20360%20353.4%20L%20390%20349.8%20L%20420%20350%20L%20450%20354.5%20L%20480%20362.2%20L%20510%20371.4%20L%20540%20379.9%20L%20570%20386%20L%20600%20388.9%20L%20630%20388.8%20L%20660%20386.8%20L%20690%20384.3%20L%20720%20382.1%20L%20750%20380%20L%20780%20377%20L%20810%20371.5%20L%20840%20361.9%20L%20870%20347.8%20L%20900%20330.2%20L%20930%20311.4%20L%20960%20294.8%20L%20990%20283.5%20L%201020%20280.1%20L%201050%20285.2%20L%201080%20297.5%20L%201110%20314.4%20L%201140%20332.3%20L%201170%20348.3%20L%201200%20360.4%20L%201230%20368.2%20L%201260%20372.7%20L%201290%20375.7%20L%201320%20378.7%20L%201350%20382.7%20L%201380%20387.4%20L%201410%20391.6%20L%201440%20393.8%20L%201470%20392.7%20L%201500%20388%20L%201530%20380.5%20L%201560%20372%20L%201590%20364.5%20L%201620%20359.8%20L%201650%20358.6%20L%201680%20360.4%20L%201710%20364%20L%201740%20367.8%20L%201770%20370.6%20L%201800%20372.3%20L%201830%20374.1%20L%201860%20377.8%20L%201890%20385.1%20L%201920%20392.8%22%20fill%3D%22none%22%20stroke%3D%22%23B79E7E%22%20stroke-opacity%3D%220.18%22%20stroke-width%3D%221.6%22%2F%3E%0A%3Cellipse%20cx%3D%22960%22%20cy%3D%22600%22%20rx%3D%22900%22%20ry%3D%2264%22%20fill%3D%22%23D4B88E%22%20fill-opacity%3D%220.10%22%20filter%3D%22url(%23psHaze)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20598.1%20L%2030%20601.3%20L%2060%20604.4%20L%2090%20606.6%20L%20120%20608.9%20L%20150%20611.3%20L%20180%20613%20L%20210%20612.9%20L%20240%20609.9%20L%20270%20603.9%20L%20300%20595.7%20L%20330%20587%20L%20360%20579.9%20L%20390%20576%20L%20420%20576%20L%20450%20579.7%20L%20480%20585.5%20L%20510%20591.6%20L%20540%20596.6%20L%20570%20600%20L%20600%20602.5%20L%20630%20605.7%20L%20660%20611.5%20L%20690%20621.1%20L%20720%20634.9%20L%20750%20651.5%20L%20780%20668.2%20L%20810%20682%20L%20840%20689.9%20L%20870%20690.5%20L%20900%20683.7%20L%20930%20671.3%20L%20960%20656.1%20L%20990%20641%20L%201020%20628.4%20L%201050%20619.5%20L%201080%20614%20L%201110%20611.1%20L%201140%20609.3%20L%201170%20607.8%20L%201200%20606.5%20L%201230%20605.8%20L%201260%20607%20L%201290%20610.9%20L%201320%20617.8%20L%201350%20626.6%20L%201380%20635.8%20L%201410%20643.3%20L%201440%20647.1%20L%201470%20646.6%20L%201500%20642.1%20L%201530%20635.1%20L%201560%20627.8%20L%201590%20621.9%20L%201620%20618.3%20L%201650%20616.5%20L%201680%20615.1%20L%201710%20611.9%20L%201740%20605.3%20L%201770%20594.3%20L%201800%20579.9%20L%201830%20564.1%20L%201860%20549.8%20L%201890%20540%20L%201920%20535.8%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23psM1)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20598.1%20L%2030%20601.3%20L%2060%20604.4%20L%2090%20606.6%20L%20120%20608.9%20L%20150%20611.3%20L%20180%20613%20L%20210%20612.9%20L%20240%20609.9%20L%20270%20603.9%20L%20300%20595.7%20L%20330%20587%20L%20360%20579.9%20L%20390%20576%20L%20420%20576%20L%20450%20579.7%20L%20480%20585.5%20L%20510%20591.6%20L%20540%20596.6%20L%20570%20600%20L%20600%20602.5%20L%20630%20605.7%20L%20660%20611.5%20L%20690%20621.1%20L%20720%20634.9%20L%20750%20651.5%20L%20780%20668.2%20L%20810%20682%20L%20840%20689.9%20L%20870%20690.5%20L%20900%20683.7%20L%20930%20671.3%20L%20960%20656.1%20L%20990%20641%20L%201020%20628.4%20L%201050%20619.5%20L%201080%20614%20L%201110%20611.1%20L%201140%20609.3%20L%201170%20607.8%20L%201200%20606.5%20L%201230%20605.8%20L%201260%20607%20L%201290%20610.9%20L%201320%20617.8%20L%201350%20626.6%20L%201380%20635.8%20L%201410%20643.3%20L%201440%20647.1%20L%201470%20646.6%20L%201500%20642.1%20L%201530%20635.1%20L%201560%20627.8%20L%201590%20621.9%20L%201620%20618.3%20L%201650%20616.5%20L%201680%20615.1%20L%201710%20611.9%20L%201740%20605.3%20L%201770%20594.3%20L%201800%20579.9%20L%201830%20564.1%20L%201860%20549.8%20L%201890%20540%20L%201920%20535.8%22%20fill%3D%22none%22%20stroke%3D%22%23C9A878%22%20stroke-opacity%3D%220.22%22%20stroke-width%3D%221.6%22%2F%3E%0A%3Cellipse%20cx%3D%22980%22%20cy%3D%22804%22%20rx%3D%22880%22%20ry%3D%2256%22%20fill%3D%22%23D4B88E%22%20fill-opacity%3D%220.09%22%20filter%3D%22url(%23psHaze)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20837.8%20L%2030%20847.4%20L%2060%20858.9%20L%2090%20866.9%20L%20120%20869.5%20L%20150%20865.7%20L%20180%20856.4%20L%20210%20843.5%20L%20240%20829.4%20L%20270%20816.9%20L%20300%20807.5%20L%20330%20801.6%20L%20360%20798.3%20L%20390%20795.8%20L%20420%20792.3%20L%20450%20786.7%20L%20480%20779%20L%20510%20770.5%20L%20540%20763%20L%20570%20758.5%20L%20600%20758.3%20L%20630%20762.6%20L%20660%20770.4%20L%20690%20780%20L%20720%20789.2%20L%20750%20796.5%20L%20780%20801%20L%20810%20803%20L%20840%20803.2%20L%20870%20802.5%20L%20900%20801.5%20L%20930%20799.7%20L%20960%20796.4%20L%20990%20790.5%20L%201020%20781.2%20L%201050%20768.7%20L%201080%20754.4%20L%201110%20740.5%20L%201140%20729.9%20L%201170%20724.8%20L%201200%20726.4%20L%201230%20734.6%20L%201260%20747.5%20L%201290%20762.6%20L%201320%20777%20L%201350%20788.7%20L%201380%20796.8%20L%201410%20801.8%20L%201440%20805%20L%201470%20808.4%20L%201500%20813%20L%201530%20819.3%20L%201560%20826.4%20L%201590%20832.8%20L%201620%20836.7%20L%201650%20836.9%20L%201680%20833.1%20L%201710%20826%20L%201740%20817.5%20L%201770%20809.4%20L%201800%20803.2%20L%201830%20799.7%20L%201860%20798.7%20L%201890%20799.3%20L%201920%20800.3%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23psM2)%22%2F%3E%0A%3Cpath%20d%3D%22M%200%20837.8%20L%2030%20847.4%20L%2060%20858.9%20L%2090%20866.9%20L%20120%20869.5%20L%20150%20865.7%20L%20180%20856.4%20L%20210%20843.5%20L%20240%20829.4%20L%20270%20816.9%20L%20300%20807.5%20L%20330%20801.6%20L%20360%20798.3%20L%20390%20795.8%20L%20420%20792.3%20L%20450%20786.7%20L%20480%20779%20L%20510%20770.5%20L%20540%20763%20L%20570%20758.5%20L%20600%20758.3%20L%20630%20762.6%20L%20660%20770.4%20L%20690%20780%20L%20720%20789.2%20L%20750%20796.5%20L%20780%20801%20L%20810%20803%20L%20840%20803.2%20L%20870%20802.5%20L%20900%20801.5%20L%20930%20799.7%20L%20960%20796.4%20L%20990%20790.5%20L%201020%20781.2%20L%201050%20768.7%20L%201080%20754.4%20L%201110%20740.5%20L%201140%20729.9%20L%201170%20724.8%20L%201200%20726.4%20L%201230%20734.6%20L%201260%20747.5%20L%201290%20762.6%20L%201320%20777%20L%201350%20788.7%20L%201380%20796.8%20L%201410%20801.8%20L%201440%20805%20L%201470%20808.4%20L%201500%20813%20L%201530%20819.3%20L%201560%20826.4%20L%201590%20832.8%20L%201620%20836.7%20L%201650%20836.9%20L%201680%20833.1%20L%201710%20826%20L%201740%20817.5%20L%201770%20809.4%20L%201800%20803.2%20L%201830%20799.7%20L%201860%20798.7%20L%201890%20799.3%20L%201920%20800.3%22%20fill%3D%22none%22%20stroke%3D%22%23C9A878%22%20stroke-opacity%3D%220.20%22%20stroke-width%3D%221.5%22%2F%3E%0A%3Crect%20x%3D%220%22%20y%3D%22928%22%20width%3D%221920%22%20height%3D%22272%22%20fill%3D%22url(%23psWater)%22%2F%3E%0A%3Cellipse%20cx%3D%22960%22%20cy%3D%22934%22%20rx%3D%22980%22%20ry%3D%2226%22%20fill%3D%22%23D4B88E%22%20opacity%3D%220.08%22%20filter%3D%22url(%23psHaze)%22%2F%3E%0A%3Cellipse%20cx%3D%221605%22%20cy%3D%22794%22%20rx%3D%22170%22%20ry%3D%22125%22%20fill%3D%22url(%23psAmber)%22%20filter%3D%22url(%23psHaze)%22%2F%3E%0A%3Cg%20fill%3D%22%230E0B09%22%3E%0A%20%20%3Crect%20x%3D%221569%22%20y%3D%22804%22%20width%3D%2272%22%20height%3D%2236%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%201543%20806%20Q%201605%20780%201667%20806%20Z%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%201561%20786%20Q%201605%20754%201649%20786%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3Crect%20x%3D%221595%22%20y%3D%22808%22%20width%3D%2220%22%20height%3D%2222%22%20rx%3D%222%22%20fill%3D%22%23F8D892%22%2F%3E%0A%3Ccircle%20cx%3D%221605%22%20cy%3D%22818%22%20r%3D%2228%22%20fill%3D%22%23E8AE5A%22%20opacity%3D%220.34%22%20filter%3D%22url(%23psSoft)%22%2F%3E%0A%3Cellipse%20cx%3D%221605%22%20cy%3D%22974%22%20rx%3D%2242%22%20ry%3D%224%22%20fill%3D%22%23F0C274%22%20opacity%3D%220.46%22%2F%3E%0A%3Cellipse%20cx%3D%221597%22%20cy%3D%221006%22%20rx%3D%2256%22%20ry%3D%223.4%22%20fill%3D%22%23D99B4E%22%20opacity%3D%220.30%22%2F%3E%0A%3Cellipse%20cx%3D%221611%22%20cy%3D%221042%22%20rx%3D%2268%22%20ry%3D%223%22%20fill%3D%22%23C4863C%22%20opacity%3D%220.20%22%2F%3E%0A%3Cellipse%20cx%3D%221601%22%20cy%3D%221084%22%20rx%3D%2282%22%20ry%3D%222.6%22%20fill%3D%22%23B87A32%22%20opacity%3D%220.14%22%2F%3E%0A%3Cpath%20d%3D%22M%20240%201200%20L%20240%20940%20M%20240%201010%20L%20180%20960%20M%20240%20990%20L%20305%20948%20M%20240%20950%20L%20195%20908%22%20stroke%3D%22%23090705%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%2F%3E%0A%3Cellipse%20cx%3D%22195%22%20cy%3D%22908%22%20rx%3D%2268%22%20ry%3D%2218%22%20fill%3D%22%230B0907%22%20opacity%3D%220.92%22%2F%3E%0A%3Cellipse%20cx%3D%22305%22%20cy%3D%22948%22%20rx%3D%2274%22%20ry%3D%2219%22%20fill%3D%22%230B0907%22%20opacity%3D%220.88%22%2F%3E%0A%3Cellipse%20cx%3D%22180%22%20cy%3D%22962%22%20rx%3D%2264%22%20ry%3D%2216%22%20fill%3D%22%230B0907%22%20opacity%3D%220.88%22%2F%3E%3C%2Fsvg%3E");
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-youhuang"] body[data-ds-dark-theme]::before {
  filter: brightness(1.15) saturate(1.30);
  background-image:
    linear-gradient(180deg, rgba(11, 18, 15, 0.62) 0%, rgba(11, 18, 15, 0.50) 45%, rgba(11, 18, 15, 0.62) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201200%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%0A%3Cfilter%20id%3D%22dbHaze%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2224%22%2F%3E%3C%2Ffilter%3E%0A%3Cfilter%20id%3D%22dbSoft%22%3E%3CfeGaussianBlur%20stdDeviation%3D%227%22%2F%3E%3C%2Ffilter%3E%0A%3CradialGradient%20id%3D%22dbMoonGlow%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23C8E8D8%22%20stop-opacity%3D%220.54%22%2F%3E%3Cstop%20offset%3D%220.45%22%20stop-color%3D%22%236FAE92%22%20stop-opacity%3D%220.22%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236FAE92%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3ClinearGradient%20id%3D%22dbM0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23487562%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23192D24%22%20stop-opacity%3D%220.46%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22dbM1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2327473A%22%20stop-opacity%3D%220.90%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230D1914%22%20stop-opacity%3D%220.72%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22dbWater%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%230D1E17%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23060D0A%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22%230A120F%22%2F%3E%3Ccircle%20cx%3D%22860.7%22%20cy%3D%2270.2%22%20r%3D%221.9%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221825.5%22%20cy%3D%22294.9%22%20r%3D%221.4%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%221479.2%22%20cy%3D%2282.8%22%20r%3D%221.3%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22886.6%22%20cy%3D%22249.7%22%20r%3D%221%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22355.6%22%20cy%3D%22300.1%22%20r%3D%221.2%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22916.8%22%20cy%3D%22107.1%22%20r%3D%221.3%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22715%22%20cy%3D%22403.9%22%20r%3D%221.6%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%221572.1%22%20cy%3D%22381.6%22%20r%3D%221.7%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22422.5%22%20cy%3D%22133.6%22%20r%3D%222.1%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%22288.7%22%20cy%3D%22103.4%22%20r%3D%221%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22101.5%22%20cy%3D%22388.6%22%20r%3D%221.3%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221149.9%22%20cy%3D%22132.8%22%20r%3D%221.9%22%20fill%3D%22%23D8EAE0%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%221380%22%20cy%3D%22295%22%20rx%3D%22280%22%20ry%3D%22250%22%20fill%3D%22url(%23dbMoonGlow)%22%2F%3E%3Ccircle%20cx%3D%221380%22%20cy%3D%22295%22%20r%3D%2252%22%20fill%3D%22%23E1F2E8%22%20fill-opacity%3D%220.90%22%2F%3E%3Cpath%20d%3D%22M%200%20387.9%20L%2030%20390.5%20L%2060%20395.2%20L%2090%20400.4%20L%20120%20404.9%20L%20150%20408%20L%20180%20410.2%20L%20210%20412.6%20L%20240%20416%20L%20270%20420.6%20L%20300%20425.8%20L%20330%20429.9%20L%20360%20431.3%20L%20390%20428.5%20L%20420%20421.4%20L%20450%20410.8%20L%20480%20399%20L%20510%20388.6%20L%20540%20381.7%20L%20570%20379.3%20L%20600%20381.1%20L%20630%20385.1%20L%20660%20389%20L%20690%20390.4%20L%20720%20387.9%20L%20750%20382%20L%20780%20374.2%20L%20810%20367.3%20L%20840%20363.8%20L%20870%20365.4%20L%20900%20372.3%20L%20930%20383.3%20L%20960%20396%20L%20990%20407.6%20L%201020%20416.2%20L%201050%20420.6%20L%201080%20421.3%20L%201110%20419.3%20L%201140%20416.4%20L%201170%20413.6%20L%201200%20411.4%20L%201230%20409.2%20L%201260%20406.1%20L%201290%20401.3%20L%201320%20394.5%20L%201350%20386.5%20L%201380%20379.3%20L%201410%20374.8%20L%201440%20375.1%20L%201470%20380.6%20L%201500%20390.8%20L%201530%20403.6%20L%201560%20416.4%20L%201590%20426.4%20L%201620%20432.2%20L%201650%20433.7%20L%201680%20432.4%20L%201710%20430.4%20L%201740%20430.2%20L%201770%20433.4%20L%201800%20440.1%20L%201830%20448.9%20L%201860%20457.5%20L%201890%20463.2%20L%201920%20465.3%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23dbM0)%22%2F%3E%3Cpath%20d%3D%22M%200%20387.9%20L%2030%20390.5%20L%2060%20395.2%20L%2090%20400.4%20L%20120%20404.9%20L%20150%20408%20L%20180%20410.2%20L%20210%20412.6%20L%20240%20416%20L%20270%20420.6%20L%20300%20425.8%20L%20330%20429.9%20L%20360%20431.3%20L%20390%20428.5%20L%20420%20421.4%20L%20450%20410.8%20L%20480%20399%20L%20510%20388.6%20L%20540%20381.7%20L%20570%20379.3%20L%20600%20381.1%20L%20630%20385.1%20L%20660%20389%20L%20690%20390.4%20L%20720%20387.9%20L%20750%20382%20L%20780%20374.2%20L%20810%20367.3%20L%20840%20363.8%20L%20870%20365.4%20L%20900%20372.3%20L%20930%20383.3%20L%20960%20396%20L%20990%20407.6%20L%201020%20416.2%20L%201050%20420.6%20L%201080%20421.3%20L%201110%20419.3%20L%201140%20416.4%20L%201170%20413.6%20L%201200%20411.4%20L%201230%20409.2%20L%201260%20406.1%20L%201290%20401.3%20L%201320%20394.5%20L%201350%20386.5%20L%201380%20379.3%20L%201410%20374.8%20L%201440%20375.1%20L%201470%20380.6%20L%201500%20390.8%20L%201530%20403.6%20L%201560%20416.4%20L%201590%20426.4%20L%201620%20432.2%20L%201650%20433.7%20L%201680%20432.4%20L%201710%20430.4%20L%201740%20430.2%20L%201770%20433.4%20L%201800%20440.1%20L%201830%20448.9%20L%201860%20457.5%20L%201890%20463.2%20L%201920%20465.3%22%20fill%3D%22none%22%20stroke%3D%22%238EC9AE%22%20stroke-opacity%3D%220.20%22%20stroke-width%3D%221.6%22%2F%3E%3Cellipse%20cx%3D%22940%22%20cy%3D%22650%22%20rx%3D%22920%22%20ry%3D%2262%22%20fill%3D%22%23B6DCC9%22%20fill-opacity%3D%220.11%22%20filter%3D%22url(%23dbHaze)%22%2F%3E%3Cpath%20d%3D%22M%200%20651.6%20L%2030%20656.1%20L%2060%20664.4%20L%2090%20676.4%20L%20120%20691%20L%20150%20706%20L%20180%20718.6%20L%20210%20726.3%20L%20240%20727.2%20L%20270%20721.5%20L%20300%20710.4%20L%20330%20696.4%20L%20360%20682.3%20L%20390%20670.2%20L%20420%20661.3%20L%20450%20655.7%20L%20480%20652.7%20L%20510%20651.1%20L%20540%20650.2%20L%20570%20649.9%20L%20600%20650.8%20L%20630%20653.8%20L%20660%20659.5%20L%20690%20667.9%20L%20720%20678.1%20L%20750%20688.3%20L%20780%20696.2%20L%20810%20700.1%20L%20840%20699%20L%20870%20693.3%20L%20900%20684.7%20L%20930%20675.3%20L%20960%20667%20L%20990%20661%20L%201020%20657.4%20L%201050%20654.8%20L%201080%20651.4%20L%201110%20645.3%20L%201140%20635.9%20L%201170%20623.3%20L%201200%20609.4%20L%201230%20596.8%20L%201260%20588%20L%201290%20585%20L%201320%20588.1%20L%201350%20596.5%20L%201380%20608.1%20L%201410%20620.4%20L%201440%20631.2%20L%201470%20639.3%20L%201500%20644.5%20L%201530%20647.4%20L%201560%20648.9%20L%201590%20649.7%20L%201620%20650%20L%201650%20649.1%20L%201680%20646.1%20L%201710%20640.2%20L%201740%20631.2%20L%201770%20620.1%20L%201800%20608.9%20L%201830%20599.8%20L%201860%20594.7%20L%201890%20595%20L%201920%20597.9%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23dbM1)%22%2F%3E%3Cpath%20d%3D%22M%200%20651.6%20L%2030%20656.1%20L%2060%20664.4%20L%2090%20676.4%20L%20120%20691%20L%20150%20706%20L%20180%20718.6%20L%20210%20726.3%20L%20240%20727.2%20L%20270%20721.5%20L%20300%20710.4%20L%20330%20696.4%20L%20360%20682.3%20L%20390%20670.2%20L%20420%20661.3%20L%20450%20655.7%20L%20480%20652.7%20L%20510%20651.1%20L%20540%20650.2%20L%20570%20649.9%20L%20600%20650.8%20L%20630%20653.8%20L%20660%20659.5%20L%20690%20667.9%20L%20720%20678.1%20L%20750%20688.3%20L%20780%20696.2%20L%20810%20700.1%20L%20840%20699%20L%20870%20693.3%20L%20900%20684.7%20L%20930%20675.3%20L%20960%20667%20L%20990%20661%20L%201020%20657.4%20L%201050%20654.8%20L%201080%20651.4%20L%201110%20645.3%20L%201140%20635.9%20L%201170%20623.3%20L%201200%20609.4%20L%201230%20596.8%20L%201260%20588%20L%201290%20585%20L%201320%20588.1%20L%201350%20596.5%20L%201380%20608.1%20L%201410%20620.4%20L%201440%20631.2%20L%201470%20639.3%20L%201500%20644.5%20L%201530%20647.4%20L%201560%20648.9%20L%201590%20649.7%20L%201620%20650%20L%201650%20649.1%20L%201680%20646.1%20L%201710%20640.2%20L%201740%20631.2%20L%201770%20620.1%20L%201800%20608.9%20L%201830%20599.8%20L%201860%20594.7%20L%201890%20595%20L%201920%20597.9%22%20fill%3D%22none%22%20stroke%3D%22%237FC4A2%22%20stroke-opacity%3D%220.24%22%20stroke-width%3D%221.8%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22930%22%20width%3D%221920%22%20height%3D%22270%22%20fill%3D%22url(%23dbWater)%22%2F%3E%3Cellipse%20cx%3D%221380%22%20cy%3D%22958%22%20rx%3D%2234%22%20ry%3D%223.2%22%20fill%3D%22%23CFEADF%22%20opacity%3D%220.52%22%2F%3E%3Cellipse%20cx%3D%221368%22%20cy%3D%22988%22%20rx%3D%2248%22%20ry%3D%223%22%20fill%3D%22%23B8DFCE%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221390%22%20cy%3D%221024%22%20rx%3D%2262%22%20ry%3D%222.8%22%20fill%3D%22%23A0CEBA%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%221374%22%20cy%3D%221068%22%20rx%3D%2274%22%20ry%3D%222.4%22%20fill%3D%22%2388B8A2%22%20opacity%3D%220.14%22%2F%3E%3Cline%20x1%3D%221700%22%20y1%3D%221200%22%20x2%3D%221699.3%22%20y2%3D%221080%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2216%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221699.3%22%20y1%3D%221080%22%20x2%3D%221697.3%22%20y2%3D%22960%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2215.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221699.3%22%20cy%3D%221080%22%20rx%3D%2214.1%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221697.3%22%20y1%3D%22960%22%20x2%3D%221693.9%22%20y2%3D%22840%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2214.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221697.3%22%20cy%3D%22960%22%20rx%3D%2213.5%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221693.9%22%20y1%3D%22840%22%20x2%3D%221689.1%22%20y2%3D%22720%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221693.9%22%20cy%3D%22840%22%20rx%3D%2212.9%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221689.1%22%20y1%3D%22720%22%20x2%3D%221683%22%20y2%3D%22600%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2213.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221689.1%22%20cy%3D%22720%22%20rx%3D%2212.2%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cpath%20d%3D%22M%201689.1%20720%20Q%201641%20729.1%201597.3%20768.8%20Q%201654.6%20754.8%201689.1%20720%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201689.1%20720%20Q%201650%20709.3%201603.2%20723%20Q%201650.9%20733.4%201689.1%20720%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201689.1%20720%20Q%201661.2%20739.3%201644.8%20776.7%20Q%201677.1%20751.7%201689.1%20720%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%221683%22%20y1%3D%22600%22%20x2%3D%221675.5%22%20y2%3D%22480%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2212.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221683%22%20cy%3D%22600%22%20rx%3D%2211.6%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221675.5%22%20y1%3D%22480%22%20x2%3D%221666.7%22%20y2%3D%22360%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2212%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221675.5%22%20cy%3D%22480%22%20rx%3D%2211%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cpath%20d%3D%22M%201675.5%20480%20Q%201619.6%20496.8%201572.7%20549.3%20Q%201639%20525.6%201675.5%20480%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201675.5%20480%20Q%201629.9%20472.6%201578.5%20493.6%20Q%201633.8%20499.7%201675.5%20480%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201675.5%20480%20Q%201644%20456%201596.6%20451.3%20Q%201636%20478.1%201675.5%20480%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201675.5%20480%20Q%201650.7%20504.5%201640.8%20545.3%20Q%201669%20514.3%201675.5%20480%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%221666.7%22%20y1%3D%22360%22%20x2%3D%221656.5%22%20y2%3D%22240%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2211.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221666.7%22%20cy%3D%22360%22%20rx%3D%2210.4%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221656.5%22%20y1%3D%22240%22%20x2%3D%221644.9%22%20y2%3D%22120%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2210.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221656.5%22%20cy%3D%22240%22%20rx%3D%229.8%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cpath%20d%3D%22M%201656.5%20240%20Q%201611.3%20242.1%201566.3%20272.8%20Q%201620.5%20267.4%201656.5%20240%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M%201656.5%20240%20Q%201622.7%20225.5%201578.9%20231.8%20Q%201620.4%20247.2%201656.5%20240%20Z%22%20fill%3D%22%2308100C%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%221644.9%22%20y1%3D%22120%22%20x2%3D%221632%22%20y2%3D%220%22%20stroke%3D%22%2308100C%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%221644.9%22%20cy%3D%22120%22%20rx%3D%229.2%22%20ry%3D%222.4%22%20fill%3D%22%2308100C%22%20opacity%3D%221%22%2F%3E%3Cline%20x1%3D%221805%22%20y1%3D%221200%22%20x2%3D%221804.5%22%20y2%3D%221066.7%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%2212%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cline%20x1%3D%221804.5%22%20y1%3D%221066.7%22%20x2%3D%221802.8%22%20y2%3D%22933.3%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%2211.4%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221804.5%22%20cy%3D%221066.7%22%20rx%3D%2210.5%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221802.8%22%20y1%3D%22933.3%22%20x2%3D%221800.1%22%20y2%3D%22800%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%2210.9%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221802.8%22%20cy%3D%22933.3%22%20rx%3D%2210%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221800.1%22%20y1%3D%22800%22%20x2%3D%221796.3%22%20y2%3D%22666.7%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%2210.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221800.1%22%20cy%3D%22800%22%20rx%3D%229.5%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221796.3%22%20y1%3D%22666.7%22%20x2%3D%221791.4%22%20y2%3D%22533.3%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%229.8%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221796.3%22%20cy%3D%22666.7%22%20rx%3D%229%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221791.4%22%20y1%3D%22533.3%22%20x2%3D%221785.4%22%20y2%3D%22400%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%229.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221791.4%22%20cy%3D%22533.3%22%20rx%3D%228.5%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M%201791.4%20533.3%20Q%201748.2%20536.9%201706.1%20567.8%20Q%201757.9%20560.8%201791.4%20533.3%20Z%22%20fill%3D%22%230A1410%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%201791.4%20533.3%20Q%201759%20518%201716.2%20522.8%20Q%201756.1%20539.1%201791.4%20533.3%20Z%22%20fill%3D%22%230A1410%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%201791.4%20533.3%20Q%201765.3%20550.1%201749%20583.9%20Q%201779.4%20562%201791.4%20533.3%20Z%22%20fill%3D%22%230A1410%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%221785.4%22%20y1%3D%22400%22%20x2%3D%221778.4%22%20y2%3D%22266.7%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%228.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221785.4%22%20cy%3D%22400%22%20rx%3D%227.9%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221778.4%22%20y1%3D%22266.7%22%20x2%3D%221770.2%22%20y2%3D%22133.3%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%228.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221778.4%22%20cy%3D%22266.7%22%20rx%3D%227.5%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M%201778.4%20266.7%20Q%201733.7%20281.8%201697.5%20325.4%20Q%201750.2%20304.4%201778.4%20266.7%20Z%22%20fill%3D%22%230A1410%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%201778.4%20266.7%20Q%201740.5%20259.1%201696.8%20275.2%20Q%201742.9%20281.9%201778.4%20266.7%20Z%22%20fill%3D%22%230A1410%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%221770.2%22%20y1%3D%22133.3%22%20x2%3D%221761%22%20y2%3D%220%22%20stroke%3D%22%230A1410%22%20stroke-width%3D%227.5%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.78%22%2F%3E%3Cellipse%20cx%3D%221770.2%22%20cy%3D%22133.3%22%20rx%3D%226.9%22%20ry%3D%222.4%22%20fill%3D%22%230A1410%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%221585%22%20y1%3D%221200%22%20x2%3D%221585.5%22%20y2%3D%221050%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cline%20x1%3D%221585.5%22%20y1%3D%221050%22%20x2%3D%221587%22%20y2%3D%22900%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%228.5%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221585.5%22%20cy%3D%221050%22%20rx%3D%227.8%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%221587%22%20y1%3D%22900%22%20x2%3D%221589.5%22%20y2%3D%22750%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%228.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221587%22%20cy%3D%22900%22%20rx%3D%227.5%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%221589.5%22%20y1%3D%22750%22%20x2%3D%221593%22%20y2%3D%22600%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%227.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221589.5%22%20cy%3D%22750%22%20rx%3D%227%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%221593%22%20y1%3D%22600%22%20x2%3D%221597.5%22%20y2%3D%22450%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%227.1%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221593%22%20cy%3D%22600%22%20rx%3D%226.5%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%221597.5%22%20y1%3D%22450%22%20x2%3D%221603%22%20y2%3D%22300%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%226.6%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221597.5%22%20cy%3D%22450%22%20rx%3D%226.1%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M%201597.5%20450%20Q%201626.5%20475.5%201672.4%20483.4%20Q%201635.9%20454.5%201597.5%20450%20Z%22%20fill%3D%22%23162A22%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M%201597.5%20450%20Q%201610.5%20478.3%201641.7%20499%20Q%201624.2%20465.9%201597.5%20450%20Z%22%20fill%3D%22%23162A22%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%221603%22%20y1%3D%22300%22%20x2%3D%221609.5%22%20y2%3D%22150%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%226.2%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221603%22%20cy%3D%22300%22%20rx%3D%225.7%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%221609.5%22%20y1%3D%22150%22%20x2%3D%221617%22%20y2%3D%220%22%20stroke%3D%22%23162A22%22%20stroke-width%3D%225.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%221609.5%22%20cy%3D%22150%22%20rx%3D%225.2%22%20ry%3D%222.4%22%20fill%3D%22%23162A22%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M%201609.5%20150%20Q%201644.2%20172.8%201694.1%20174.3%20Q%201651%20149.1%201609.5%20150%20Z%22%20fill%3D%22%23162A22%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M%201609.5%20150%20Q%201626.4%20178.4%201661.5%20196.8%20Q%201639.5%20163.8%201609.5%20150%20Z%22%20fill%3D%22%23162A22%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22190%22%20y1%3D%221200%22%20x2%3D%22191%22%20y2%3D%221028.6%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%2211%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cline%20x1%3D%22191%22%20y1%3D%221028.6%22%20x2%3D%22193.9%22%20y2%3D%22857.1%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%2210.3%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22191%22%20cy%3D%221028.6%22%20rx%3D%229.5%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%22193.9%22%20y1%3D%22857.1%22%20x2%3D%22198.8%22%20y2%3D%22685.7%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%229.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22193.9%22%20cy%3D%22857.1%22%20rx%3D%228.9%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%22198.8%22%20y1%3D%22685.7%22%20x2%3D%22205.7%22%20y2%3D%22514.3%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22198.8%22%20cy%3D%22685.7%22%20rx%3D%228.3%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%22205.7%22%20y1%3D%22514.3%22%20x2%3D%22214.5%22%20y2%3D%22342.9%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%228.4%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22205.7%22%20cy%3D%22514.3%22%20rx%3D%227.7%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M%20205.7%20514.3%20Q%20246.2%20515.2%20288.3%20490.6%20Q%20239.6%20492%20205.7%20514.3%20Z%22%20fill%3D%22%230B1511%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%20205.7%20514.3%20Q%20235.3%20530.9%20276.1%20529.3%20Q%20239.5%20511.2%20205.7%20514.3%20Z%22%20fill%3D%22%230B1511%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%20205.7%20514.3%20Q%20232.1%20504.3%20253%20477.3%20Q%20221.8%20491%20205.7%20514.3%20Z%22%20fill%3D%22%230B1511%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22214.5%22%20y1%3D%22342.9%22%20x2%3D%22225.3%22%20y2%3D%22171.4%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%227.7%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22214.5%22%20cy%3D%22342.9%22%20rx%3D%227.1%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%22225.3%22%20y1%3D%22171.4%22%20x2%3D%22238%22%20y2%3D%220%22%20stroke%3D%22%230B1511%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22butt%22%20opacity%3D%220.74%22%2F%3E%3Cellipse%20cx%3D%22225.3%22%20cy%3D%22171.4%22%20rx%3D%226.4%22%20ry%3D%222.4%22%20fill%3D%22%230B1511%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M%20225.3%20171.4%20Q%20262.7%20167%20298.3%20138.9%20Q%20253.6%20146.6%20225.3%20171.4%20Z%22%20fill%3D%22%230B1511%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M%20225.3%20171.4%20Q%20253.8%20183.7%20290.9%20178.3%20Q%20255.8%20165.3%20225.3%20171.4%20Z%22%20fill%3D%22%230B1511%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%221520%22%20cy%3D%22760%22%20r%3D%2224.75%22%20fill%3D%22%23DFBA6A%22%20opacity%3D%220.30%22%20filter%3D%22url(%23dbSoft)%22%2F%3E%3Ccircle%20cx%3D%221520%22%20cy%3D%22760%22%20r%3D%225.5%22%20fill%3D%22%23F6DEA0%22%20opacity%3D%220.95%22%2F%3E%3Ccircle%20cx%3D%221640%22%20cy%3D%22680%22%20r%3D%2218.900000000000002%22%20fill%3D%22%23DFBA6A%22%20opacity%3D%220.30%22%20filter%3D%22url(%23dbSoft)%22%2F%3E%3Ccircle%20cx%3D%221640%22%20cy%3D%22680%22%20r%3D%224.2%22%20fill%3D%22%23F6DEA0%22%20opacity%3D%220.95%22%2F%3E%3Ccircle%20cx%3D%221460%22%20cy%3D%22880%22%20r%3D%2221.599999999999998%22%20fill%3D%22%23DFBA6A%22%20opacity%3D%220.30%22%20filter%3D%22url(%23dbSoft)%22%2F%3E%3Ccircle%20cx%3D%221460%22%20cy%3D%22880%22%20r%3D%224.8%22%20fill%3D%22%23F6DEA0%22%20opacity%3D%220.95%22%2F%3E%3Ccircle%20cx%3D%22280%22%20cy%3D%22790%22%20r%3D%2220.25%22%20fill%3D%22%23DFBA6A%22%20opacity%3D%220.30%22%20filter%3D%22url(%23dbSoft)%22%2F%3E%3Ccircle%20cx%3D%22280%22%20cy%3D%22790%22%20r%3D%224.5%22%20fill%3D%22%23F6DEA0%22%20opacity%3D%220.95%22%2F%3E%3Ccircle%20cx%3D%22390%22%20cy%3D%22870%22%20r%3D%2216.2%22%20fill%3D%22%23DFBA6A%22%20opacity%3D%220.30%22%20filter%3D%22url(%23dbSoft)%22%2F%3E%3Ccircle%20cx%3D%22390%22%20cy%3D%22870%22%20r%3D%223.6%22%20fill%3D%22%23F6DEA0%22%20opacity%3D%220.95%22%2F%3E%3C%2Fsvg%3E");
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-zichen"] body[data-ds-dark-theme]::before {
  filter: brightness(1.15) saturate(1.30);
  background-image:
    linear-gradient(180deg, rgba(15, 13, 21, 0.62) 0%, rgba(15, 13, 21, 0.50) 45%, rgba(15, 13, 21, 0.62) 100%),
    url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201200%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Cdefs%3E%0A%3Cfilter%20id%3D%22inHaze%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2224%22%2F%3E%3C%2Ffilter%3E%0A%3Cfilter%20id%3D%22inSoft%22%3E%3CfeGaussianBlur%20stdDeviation%3D%227%22%2F%3E%3C%2Ffilter%3E%0A%3CradialGradient%20id%3D%22inMoonGlow%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23E2D4F4%22%20stop-opacity%3D%220.56%22%2F%3E%3Cstop%20offset%3D%220.45%22%20stop-color%3D%22%239A78C4%22%20stop-opacity%3D%220.24%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%239A78C4%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3Cmask%20id%3D%22inCrescent%22%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%221492%22%20cy%3D%22280%22%20r%3D%2245%22%20fill%3D%22%23000000%22%2F%3E%3C%2Fmask%3E%0A%3ClinearGradient%20id%3D%22inM0%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236A5A8C%22%20stop-opacity%3D%220.72%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2328213B%22%20stop-opacity%3D%220.46%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22inM1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2340355B%22%20stop-opacity%3D%220.88%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23191426%22%20stop-opacity%3D%220.64%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22inM2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232B233D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230B0912%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22inWater%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23141021%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2308060D%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22inShaft%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23DFD2F2%22%20stop-opacity%3D%220.34%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238B72B0%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22%230F0C16%22%2F%3E%3Ccircle%20cx%3D%22101.3%22%20cy%3D%22274.4%22%20r%3D%221%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22733.8%22%20cy%3D%22159.1%22%20r%3D%221.7%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22761.4%22%20cy%3D%22293.5%22%20r%3D%221.8%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22411.7%22%20cy%3D%22402.1%22%20r%3D%221.4%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22280.3%22%20cy%3D%22118.5%22%20r%3D%222.1%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%22637.6%22%20cy%3D%22277.8%22%20r%3D%221.8%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22515.2%22%20cy%3D%22241.6%22%20r%3D%221.3%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221220.5%22%20cy%3D%22428.8%22%20r%3D%221.9%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22335.7%22%20cy%3D%22427.4%22%20r%3D%221.4%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22244.7%22%20cy%3D%2274.7%22%20r%3D%221.3%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22485.4%22%20cy%3D%22289.2%22%20r%3D%221.9%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221167.6%22%20cy%3D%22349.6%22%20r%3D%221.4%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%221081.8%22%20cy%3D%2284.6%22%20r%3D%221.7%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221088.9%22%20cy%3D%22202.5%22%20r%3D%221%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22146.2%22%20cy%3D%22343.5%22%20r%3D%221.2%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221708.1%22%20cy%3D%22221.1%22%20r%3D%221.9%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22898.1%22%20cy%3D%22300.2%22%20r%3D%221.8%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%221001.1%22%20cy%3D%22335.8%22%20r%3D%221.3%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%221049.3%22%20cy%3D%22383.3%22%20r%3D%221.2%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22417.6%22%20cy%3D%22346.7%22%20r%3D%221.4%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22876.8%22%20cy%3D%2275.3%22%20r%3D%221.6%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22401.1%22%20cy%3D%22303.3%22%20r%3D%221.4%22%20fill%3D%22%23EFE8F8%22%20opacity%3D%220.4%22%2F%3E%3Cellipse%20cx%3D%221470%22%20cy%3D%22290%22%20rx%3D%22280%22%20ry%3D%22250%22%20fill%3D%22url(%23inMoonGlow)%22%2F%3E%3Ccircle%20cx%3D%221470%22%20cy%3D%22290%22%20r%3D%2250%22%20fill%3D%22%23F0E8F9%22%20fill-opacity%3D%220.96%22%20mask%3D%22url(%23inCrescent)%22%2F%3E%3Cpath%20d%3D%22M%200%20372.4%20L%2030%20374.8%20L%2060%20379.9%20L%2090%20386.4%20L%20120%20392.3%20L%20150%20396.2%20L%20180%20397.5%20L%20210%20397.2%20L%20240%20397.1%20L%20270%20399.4%20L%20300%20405.5%20L%20330%20415.8%20L%20360%20428.7%20L%20390%20441.5%20L%20420%20450.9%20L%20450%20453.9%20L%20480%20449.3%20L%20510%20437.6%20L%20540%20421.1%20L%20570%20403%20L%20600%20386.8%20L%20630%20375%20L%20660%20368.6%20L%20690%20366.8%20L%20720%20367.9%20L%20750%20370%20L%20780%20371.4%20L%20810%20371.7%20L%20840%20371.5%20L%20870%20372%20L%20900%20374.6%20L%20930%20379.6%20L%20960%20386.5%20L%20990%20393.9%20L%201020%20399.6%20L%201050%20401.9%20L%201080%20399.9%20L%201110%20394.1%20L%201140%20386.1%20L%201170%20378.1%20L%201200%20371.9%20L%201230%20368.3%20L%201260%20366.8%20L%201290%20365.7%20L%201320%20362.6%20L%201350%20355.8%20L%201380%20344.6%20L%201410%20330.1%20L%201440%20314.8%20L%201470%20302.2%20L%201500%20295.4%20L%201530%20296.4%20L%201560%20305.2%20L%201590%20320.1%20L%201620%20338%20L%201650%20355.5%20L%201680%20369.8%20L%201710%20379.4%20L%201740%20384.3%20L%201770%20385.8%20L%201800%20385.7%20L%201830%20385.2%20L%201860%20384.9%20L%201890%20384.3%20L%201920%20383.3%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23inM0)%22%2F%3E%3Cpath%20d%3D%22M%200%20372.4%20L%2030%20374.8%20L%2060%20379.9%20L%2090%20386.4%20L%20120%20392.3%20L%20150%20396.2%20L%20180%20397.5%20L%20210%20397.2%20L%20240%20397.1%20L%20270%20399.4%20L%20300%20405.5%20L%20330%20415.8%20L%20360%20428.7%20L%20390%20441.5%20L%20420%20450.9%20L%20450%20453.9%20L%20480%20449.3%20L%20510%20437.6%20L%20540%20421.1%20L%20570%20403%20L%20600%20386.8%20L%20630%20375%20L%20660%20368.6%20L%20690%20366.8%20L%20720%20367.9%20L%20750%20370%20L%20780%20371.4%20L%20810%20371.7%20L%20840%20371.5%20L%20870%20372%20L%20900%20374.6%20L%20930%20379.6%20L%20960%20386.5%20L%20990%20393.9%20L%201020%20399.6%20L%201050%20401.9%20L%201080%20399.9%20L%201110%20394.1%20L%201140%20386.1%20L%201170%20378.1%20L%201200%20371.9%20L%201230%20368.3%20L%201260%20366.8%20L%201290%20365.7%20L%201320%20362.6%20L%201350%20355.8%20L%201380%20344.6%20L%201410%20330.1%20L%201440%20314.8%20L%201470%20302.2%20L%201500%20295.4%20L%201530%20296.4%20L%201560%20305.2%20L%201590%20320.1%20L%201620%20338%20L%201650%20355.5%20L%201680%20369.8%20L%201710%20379.4%20L%201740%20384.3%20L%201770%20385.8%20L%201800%20385.7%20L%201830%20385.2%20L%201860%20384.9%20L%201890%20384.3%20L%201920%20383.3%22%20fill%3D%22none%22%20stroke%3D%22%23C5B2DE%22%20stroke-opacity%3D%220.22%22%20stroke-width%3D%221.6%22%2F%3E%3Cellipse%20cx%3D%22960%22%20cy%3D%22615%22%20rx%3D%22900%22%20ry%3D%2260%22%20fill%3D%22%23D9CBEB%22%20fill-opacity%3D%220.11%22%20filter%3D%22url(%23inHaze)%22%2F%3E%3Cpath%20d%3D%22M%200%20590.7%20L%2030%20596.8%20L%2060%20602.4%20L%2090%20604.7%20L%20120%20605.6%20L%20150%20606.9%20L%20180%20609.8%20L%20210%20614.5%20L%20240%20620.1%20L%20270%20625%20L%20300%20627.6%20L%20330%20627.1%20L%20360%20623.5%20L%20390%20617.8%20L%20420%20611.8%20L%20450%20607%20L%20480%20604.5%20L%20510%20604.3%20L%20540%20605.4%20L%20570%20606.6%20L%20600%20606.6%20L%20630%20605.3%20L%20660%20603.2%20L%20690%20602.1%20L%20720%20604%20L%20750%20610.4%20L%20780%20621.5%20L%20810%20636.4%20L%20840%20652.5%20L%20870%20666.8%20L%20900%20676.3%20L%20930%20679.3%20L%20960%20675.8%20L%20990%20667.1%20L%201020%20656%20L%201050%20645.1%20L%201080%20636.8%20L%201110%20631.9%20L%201140%20630.2%20L%201170%20630.2%20L%201200%20630.1%20L%201230%20628.7%20L%201260%20625.5%20L%201290%20621.2%20L%201320%20617.2%20L%201350%20615%20L%201380%20615.4%20L%201410%20618.6%20L%201440%20623.6%20L%201470%20628.8%20L%201500%20632.6%20L%201530%20634.2%20L%201560%20633.5%20L%201590%20631.6%20L%201620%20630.2%20L%201650%20630.5%20L%201680%20633.1%20L%201710%20637.3%20L%201740%20641.5%20L%201770%20643.3%20L%201800%20640.8%20L%201830%20632.9%20L%201860%20620.2%20L%201890%20604.8%20L%201920%20592.7%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23inM1)%22%2F%3E%3Cpath%20d%3D%22M%200%20590.7%20L%2030%20596.8%20L%2060%20602.4%20L%2090%20604.7%20L%20120%20605.6%20L%20150%20606.9%20L%20180%20609.8%20L%20210%20614.5%20L%20240%20620.1%20L%20270%20625%20L%20300%20627.6%20L%20330%20627.1%20L%20360%20623.5%20L%20390%20617.8%20L%20420%20611.8%20L%20450%20607%20L%20480%20604.5%20L%20510%20604.3%20L%20540%20605.4%20L%20570%20606.6%20L%20600%20606.6%20L%20630%20605.3%20L%20660%20603.2%20L%20690%20602.1%20L%20720%20604%20L%20750%20610.4%20L%20780%20621.5%20L%20810%20636.4%20L%20840%20652.5%20L%20870%20666.8%20L%20900%20676.3%20L%20930%20679.3%20L%20960%20675.8%20L%20990%20667.1%20L%201020%20656%20L%201050%20645.1%20L%201080%20636.8%20L%201110%20631.9%20L%201140%20630.2%20L%201170%20630.2%20L%201200%20630.1%20L%201230%20628.7%20L%201260%20625.5%20L%201290%20621.2%20L%201320%20617.2%20L%201350%20615%20L%201380%20615.4%20L%201410%20618.6%20L%201440%20623.6%20L%201470%20628.8%20L%201500%20632.6%20L%201530%20634.2%20L%201560%20633.5%20L%201590%20631.6%20L%201620%20630.2%20L%201650%20630.5%20L%201680%20633.1%20L%201710%20637.3%20L%201740%20641.5%20L%201770%20643.3%20L%201800%20640.8%20L%201830%20632.9%20L%201860%20620.2%20L%201890%20604.8%20L%201920%20592.7%22%20fill%3D%22none%22%20stroke%3D%22%23B69ED6%22%20stroke-opacity%3D%220.24%22%20stroke-width%3D%221.8%22%2F%3E%3Cellipse%20cx%3D%22940%22%20cy%3D%22806%22%20rx%3D%22880%22%20ry%3D%2252%22%20fill%3D%22%23D9CBEB%22%20fill-opacity%3D%220.09%22%20filter%3D%22url(%23inHaze)%22%2F%3E%3Cpath%20d%3D%22M%200%20822.8%20L%2030%20831.3%20L%2060%20843.2%20L%2090%20854.4%20L%20120%20862.6%20L%20150%20866%20L%20180%20863.6%20L%20210%20856%20L%20240%20844.7%20L%20270%20832.3%20L%20300%20821%20L%20330%20812.3%20L%20360%20806.5%20L%20390%20802.7%20L%20420%20799.3%20L%20450%20794.5%20L%20480%20787.6%20L%20510%20778.4%20L%20540%20768.3%20L%20570%20759.2%20L%20600%20753.3%20L%20630%20752%20L%20660%20755.6%20L%20690%20763.3%20L%20720%20773.3%20L%20750%20783.5%20L%20780%20792.1%20L%20810%20798.2%20L%20840%20801.7%20L%20870%20803.2%20L%20900%20803.5%20L%20930%20803.1%20L%20960%20801.9%20L%20990%20799.2%20L%201020%20794%20L%201050%20785.7%20L%201080%20774.4%20L%201110%20761.1%20L%201140%20748.2%20L%201170%20737.9%20L%201200%20732.5%20L%201230%20733.3%20L%201260%20740%20L%201290%20751.2%20L%201320%20764.5%20L%201350%20777.2%20L%201380%20787.5%20L%201410%20794.8%20L%201440%20799.3%20L%201470%20802.5%20L%201500%20806.1%20L%201530%20811.5%20L%201560%20818.8%20L%201590%20827.3%20L%201620%20835.2%20L%201650%20840.8%20L%201680%20842.5%20L%201710%20839.9%20L%201740%20833.7%20L%201770%20825.3%20L%201800%20816.6%20L%201830%20809.4%20L%201860%20804.5%20L%201890%20802%20L%201920%20801.1%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22url(%23inM2)%22%2F%3E%3Cpath%20d%3D%22M%200%20822.8%20L%2030%20831.3%20L%2060%20843.2%20L%2090%20854.4%20L%20120%20862.6%20L%20150%20866%20L%20180%20863.6%20L%20210%20856%20L%20240%20844.7%20L%20270%20832.3%20L%20300%20821%20L%20330%20812.3%20L%20360%20806.5%20L%20390%20802.7%20L%20420%20799.3%20L%20450%20794.5%20L%20480%20787.6%20L%20510%20778.4%20L%20540%20768.3%20L%20570%20759.2%20L%20600%20753.3%20L%20630%20752%20L%20660%20755.6%20L%20690%20763.3%20L%20720%20773.3%20L%20750%20783.5%20L%20780%20792.1%20L%20810%20798.2%20L%20840%20801.7%20L%20870%20803.2%20L%20900%20803.5%20L%20930%20803.1%20L%20960%20801.9%20L%20990%20799.2%20L%201020%20794%20L%201050%20785.7%20L%201080%20774.4%20L%201110%20761.1%20L%201140%20748.2%20L%201170%20737.9%20L%201200%20732.5%20L%201230%20733.3%20L%201260%20740%20L%201290%20751.2%20L%201320%20764.5%20L%201350%20777.2%20L%201380%20787.5%20L%201410%20794.8%20L%201440%20799.3%20L%201470%20802.5%20L%201500%20806.1%20L%201530%20811.5%20L%201560%20818.8%20L%201590%20827.3%20L%201620%20835.2%20L%201650%20840.8%20L%201680%20842.5%20L%201710%20839.9%20L%201740%20833.7%20L%201770%20825.3%20L%201800%20816.6%20L%201830%20809.4%20L%201860%20804.5%20L%201890%20802%20L%201920%20801.1%22%20fill%3D%22none%22%20stroke%3D%22%23C8B4E3%22%20stroke-opacity%3D%220.24%22%20stroke-width%3D%221.8%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22924%22%20width%3D%221920%22%20height%3D%22276%22%20fill%3D%22url(%23inWater)%22%2F%3E%3Cpath%20d%3D%22M%201432%20924%20L%201508%20924%20L%201536%201200%20L%201404%201200%20Z%22%20fill%3D%22url(%23inShaft)%22%20opacity%3D%220.72%22%2F%3E%3Cellipse%20cx%3D%221470%22%20cy%3D%22950%22%20rx%3D%2232%22%20ry%3D%223%22%20fill%3D%22%23E6DBF4%22%20opacity%3D%220.54%22%2F%3E%3Cellipse%20cx%3D%221456%22%20cy%3D%22982%22%20rx%3D%2248%22%20ry%3D%222.8%22%20fill%3D%22%23CEBCE6%22%20opacity%3D%220.34%22%2F%3E%3Cellipse%20cx%3D%221482%22%20cy%3D%221020%22%20rx%3D%2264%22%20ry%3D%222.6%22%20fill%3D%22%23B59ED4%22%20opacity%3D%220.22%22%2F%3E%3Cellipse%20cx%3D%221462%22%20cy%3D%221066%22%20rx%3D%2278%22%20ry%3D%222.4%22%20fill%3D%22%239E86C0%22%20opacity%3D%220.14%22%2F%3E%3Cellipse%20cx%3D%22420%22%20cy%3D%22896%22%20rx%3D%2246%22%20ry%3D%2232%22%20fill%3D%22%23D69B78%22%20opacity%3D%220.44%22%20filter%3D%22url(%23inHaze)%22%2F%3E%3Ccircle%20cx%3D%22420%22%20cy%3D%22896%22%20r%3D%226%22%20fill%3D%22%23F2CAA8%22%20opacity%3D%220.96%22%2F%3E%3Cellipse%20cx%3D%22420%22%20cy%3D%22948%22%20rx%3D%2218%22%20ry%3D%222.6%22%20fill%3D%22%23E8B692%22%20opacity%3D%220.44%22%2F%3E%3Cellipse%20cx%3D%22416%22%20cy%3D%22976%22%20rx%3D%2226%22%20ry%3D%222.4%22%20fill%3D%22%23D69B78%22%20opacity%3D%220.24%22%2F%3E%3C%2Fsvg%3E");
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-zhusu"] body:not([data-ds-dark-theme]) [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(243, 246, 242, 0.84) !important;
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-ouhe"] body:not([data-ds-dark-theme]) [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(247, 243, 245, 0.84) !important;
}
html[data-songgrid-theme="on"][data-songgrid-light="song-grid-juanbo"] body:not([data-ds-dark-theme]) [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(246, 240, 228, 0.84) !important;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-songyan"] body[data-ds-dark-theme] [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(22, 20, 17, 0.64) !important;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-youhuang"] body[data-ds-dark-theme] [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(15, 23, 20, 0.64) !important;
}
html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-zichen"] body[data-ds-dark-theme] [class*="_root"]:has([class*="_scrollBody"]) {
  background: rgba(19, 17, 26, 0.64) !important;
}
`;

		function injectStyles(css, tagId) {
			if (typeof document === "undefined") return;
			if (document.querySelector('style[data-plugin-css="' + tagId + '"]')) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-theme-songgrid";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}

		// ---- 持久化契约 -----------------------------------------------------
		// 命名空间 = **宿主插件条目的 id**，不是随便起的名字：0.2.0-rc.2 的 settings
		// 服务按条目服务命名空间，条目在 lib/index.js 里声明 Config 之后才会出现
		// （宿主自己的主题条目就是 id: ui-theme + export Config）。所以这里必须写
		// cordis.patch.yml 里的 id（song-grid-theme）—— 写 "songgrid" 会永远 pending。
		const THEMES_NAMESPACE = "song-grid-theme";
		const THEME_FIELD = "theme";
		const DEFAULT_SELECTION = "system";

		// ---- 选择控制器 -----------------------------------------------------
		const BUILTIN_IDS = new Set(["light", "dark"]);
		const BUILTIN_ALL_IDS = new Set(["light", "dark", "system"]);
		/** 全部宋律变体 → 各自对应的内置明暗方案。 */
		const SONGGRID_VARIANTS = Object.freeze(
			Object.fromEntries(ALL_THEMES.map((t) => [t.id, t.colorScheme]))
		);
		/** 持久化哨兵：兼容旧版本存档值 "songgrid"，也直接支持具体变体 id。 */
		const SONGGRID_SELECTION = "songgrid";
		function isSonggridSelection(value) {
			return value === SONGGRID_SELECTION || SONGGRID_VARIANTS[value] !== void 0;
		}
		/**
		 * 0.1.5 的 ThemeRuntime 只允许 light/dark/system 进入 theme 命名空间，而 settings
		 * scope 订阅的是**整份**设置镜像 —— 第三方主题一旦被持久化，adopt() 就会把偏好
		 * 拉回内置值，刚选中的主题随即被撤销（实测 0.1.0-rc.6 的写法在 rc.2 上失效）。
		 * 因此改用官方给动态包留的口子：ctx.theme.overrideTokens() 叠一层调色板，
		 * 明暗方案仍旧交给内置偏好。这样官方外观行、持久化、跟随系统都保持正常。
		 */
		function buildLayer(lightTokens, darkTokens) {
			const layer = {};
			for (const name of new Set([...Object.keys(lightTokens), ...Object.keys(darkTokens)])) {
				const fallback = lightTokens[name] ?? darkTokens[name];
				layer[name] = {
					light: lightTokens[name] ?? fallback,
					dark: darkTokens[name] ?? fallback
				};
			}
			return layer;
		}

		function createPickerStore() {
			return (0, _deepseek_ai_dsh_client_store.defineStore)({
				init: () => ({
					preference: "system",
					activeId: "dark",
					themes: [],
					revision: -1,
					songgrid: false,
					lightId: DEFAULT_LIGHT_ID,
					darkId: DEFAULT_DARK_ID
				}),
				actions: { sync: (draft, state) => {
					if (state.revision < draft.revision) return;
					if (
						state.revision === draft.revision &&
						state.songgrid === draft.songgrid &&
						state.lightId === draft.lightId &&
						state.darkId === draft.darkId
					) return;
					draft.preference = state.preference;
					draft.activeId = state.activeId;
					draft.themes = state.themes;
					draft.revision = state.revision;
					draft.songgrid = state.songgrid;
					draft.lightId = state.lightId;
					draft.darkId = state.darkId;
				} }
			});
		}

		// ---- 选择器行组件 ---------------------------------------------------
		const BUILTINS = [
			{ id: "light", label: "浅色" },
			{ id: "dark", label: "深色" },
			{ id: "system", label: "跟随系统" }
		];
		const THEME_LABELS = Object.freeze({
			"song-grid-xuanzhi": "宋律·宣纸",
			"song-grid-zhusu": "宋律·竹素",
			"song-grid-ouhe": "宋律·藕荷",
			"song-grid-juanbo": "宋律·绢帛",
			"song-grid-yemo": "宋律·夜墨",
			"song-grid-songyan": "宋律·松烟",
			"song-grid-youhuang": "宋律·幽篁",
			"song-grid-zichen": "宋律·紫宸"
		});
		const LIGHT_VARIANT_IDS = Object.freeze(LIGHT_THEMES.map((t) => t.id));
		const DARK_VARIANT_IDS = Object.freeze(DARK_THEMES.map((t) => t.id));
		const SONGGRID_VARIANT_IDS = Object.freeze([...LIGHT_VARIANT_IDS, ...DARK_VARIANT_IDS]);

		function ThemePickerRow({ useStore, setTheme, faces }) {
			const preference = useStore((state) => state.preference);
			const activeId = useStore((state) => state.activeId);
			const songgrid = useStore((state) => state.songgrid);
			const lightId = useStore((state) => state.lightId);
			const darkId = useStore((state) => state.darkId);
			// 宋律开启时，勾选跟着当前明暗方案与已选变体走。
			const checked = songgrid ? (activeId === "dark" ? darkId : lightId) : preference;
			const ids = [...BUILTINS.map((entry) => entry.id), ...SONGGRID_VARIANT_IDS];
			const checkedIndex = ids.indexOf(checked);

			const radioProps = (id) => ({
				type: "button",
				role: "radio",
				"aria-checked": checked === id,
				tabIndex: (checkedIndex < 0 ? id === ids[0] : checked === id) ? 0 : -1,
				onClick: () => {
					setTheme(id);
				}
			});

			const renderGroup = (title, variantIds) => (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
				children: [
					(0, react_jsx_runtime.jsx)("div", { className: "songgrid-subTitle", children: title }),
					(0, react_jsx_runtime.jsx)("div", {
						className: "songgrid-themeList",
						children: variantIds.map((id) => {
							const face = faces[id];
							const label = THEME_LABELS[id] ?? id;
							return (0, react_jsx_runtime.jsxs)("button", {
								...radioProps(id),
								"data-songgrid-id": id,
								className: ["songgrid-themeItem", checked === id && "songgrid-selected"].filter(Boolean).join(" "),
								children: [
									face !== void 0 && (0, react_jsx_runtime.jsx)("span", {
										className: "songgrid-swatch",
										style: { background: face.base },
										children: (0, react_jsx_runtime.jsx)("span", {
											className: "songgrid-swatchAccent",
											style: { background: face.accent }
										})
									}),
									(0, react_jsx_runtime.jsx)("span", { className: "songgrid-themeName", children: label }),
									(0, react_jsx_runtime.jsx)("span", { className: "songgrid-tick" })
								]
							}, id);
						})
					})
				]
			});

			return (0, react_jsx_runtime.jsxs)("div", {
				className: "songgrid-group",
				children: [
					(0, react_jsx_runtime.jsx)("div", { className: "songgrid-title", children: "主题" }),
					(0, react_jsx_runtime.jsxs)("div", { role: "radiogroup", className: "songgrid-group", children: [
						(0, react_jsx_runtime.jsx)("div", {
							className: "songgrid-cubeRow",
							children: BUILTINS.map(({ id, label }) => (0, react_jsx_runtime.jsx)("button", {
								...radioProps(id),
								className: ["songgrid-themeCube", checked === id && "songgrid-selected"].filter(Boolean).join(" "),
								children: label
							}, id))
						}),
						renderGroup("浅色", LIGHT_VARIANT_IDS),
						renderGroup("深色", DARK_VARIANT_IDS)
					] })
				]
			});
		}

		const THEME_FACES = Object.freeze(Object.fromEntries(ALL_THEMES.map((theme) => [theme.id, Object.freeze({
			base: theme.tokens["--dsw-alias-bg-base"],
			accent: theme.tokens["--dsw-alias-brand-primary"]
		})])));

		// ---- 客户端插件体 ---------------------------------------------------
		const inject = ["theme", "configForms", "slots"];

		function apply(ctx) {
			injectStyles(STRUCTURE_CSS, "dsh-theme-songgrid/structure.css");
			injectStyles(ICON_CSS, "dsh-theme-songgrid/icons.css");
			injectStyles(SEMANTIC_CSS, "dsh-theme-songgrid/semantic.css");
			injectStyles(TYPO_CSS, "dsh-theme-songgrid/typo.css");
			injectStyles(PICKER_CSS, "dsh-theme-songgrid/picker.css");
			injectStyles(BACKGROUND_CSS, "dsh-theme-songgrid/background.css");

			const theme = ctx.theme;
			// 0.2.0-rc.2：ctx.settingsScope.bind({namespace}) 已移除，等价物是 ctx.configForms.get(ns)
			// （dsh-client-ui-settings 提供的 configForms 服务），快照同样是 { status, value }。
			const scope = ctx.configForms.get(THEMES_NAMESPACE);
			const store = createPickerStore();
			/** 当前挂着的 Songgrid override 层；undefined = 未启用。 */
			let disableLayer;
			let layerActive = false;
			let activeLightId = DEFAULT_LIGHT_ID;
			let activeDarkId = DEFAULT_DARK_ID;
			let bound;
			const mirror = () => {
				const snapshot = theme.getTheme();
				return {
					preference: snapshot.preference,
					activeId: snapshot.active.id,
					themes: snapshot.themes,
					revision: snapshot.revision,
					songgrid: layerActive,
					lightId: activeLightId,
					darkId: activeDarkId
				};
			};
			const syncStore = () => {
				bound?.sync(mirror());
			};
			const layerOn = () => layerActive;
			/**
			 * 视觉层开关。背景 CSS 与语义强调全部挂在 html[data-songgrid-theme="on"] 下，
			 * 同时标记当前浅/深变体 id，便于多套宋律各自切换山水背景与字床浓度。
			 * 放 <html> 而不是 <body>：body 的 data-ds-dark-theme 归主题运行时管，不跟它争。
			 */
			const markVisual = (on) => {
				if (typeof document === "undefined") return;
				if (on) {
					document.documentElement.dataset.songgridTheme = "on";
					document.documentElement.dataset.songgridLight = activeLightId;
					document.documentElement.dataset.songgridDark = activeDarkId;
				} else {
					delete document.documentElement.dataset.songgridTheme;
					delete document.documentElement.dataset.songgridLight;
					delete document.documentElement.dataset.songgridDark;
				}
			};
			const enableLayer = (nextLightId = activeLightId, nextDarkId = activeDarkId) => {
				const resolvedLight = THEME_BY_ID[nextLightId]?.colorScheme === "light" ? nextLightId : DEFAULT_LIGHT_ID;
				const resolvedDark = THEME_BY_ID[nextDarkId]?.colorScheme === "dark" ? nextDarkId : DEFAULT_DARK_ID;
				if (layerActive && resolvedLight === activeLightId && resolvedDark === activeDarkId) return;
				activeLightId = resolvedLight;
				activeDarkId = resolvedDark;
				// 先翻标志再叠层：overrideTokens 内部会同步 publish，监听器必须看到最新的开关状态。
				layerActive = true;
				markVisual(true);
				const layer = buildLayer(THEME_BY_ID[activeLightId].tokens, THEME_BY_ID[activeDarkId].tokens);
				disableLayer = theme.overrideTokens("song-grid-theme", layer);
				syncStore();
			};
			const disableLayerNow = () => {
				if (!layerActive) return;
				layerActive = false;
				markVisual(false);
				const dispose = disableLayer;
				disableLayer = void 0;
				dispose?.();
				syncStore();
			};
			/**
			 * 选择存在两处，缺一不可。
			 *
			 *  · localStorage —— 浏览器侧的真相。宿主 settings 命名空间并不是总会
			 *    被服务：profile 行被版本闸禁用时 host face 根本不加载，命名空间
			 *    不注册，configForms 的 snapshot 永远停在 pending。那种情况下整份
			 *    选择只能落在本地 —— 否则刷新一次主题就掉，山水却还在，看上去正是
			 *    「主题坏了」。
			 *  · songgrid 命名空间 —— 服务端权威值，给新浏览器 / 新机器恢复用；
			 *    不可用时静默跳过，绝不因为写不进去而丢选择。
			 *
			 * 优先级：本地有值就信本地（本地显式的 "system" 也要压住过期的服务端值）。
			 */
			const LOCAL_KEY = "dsh-theme-songgrid.selection";
			const PAIR_KEY = "dsh-theme-songgrid.pair";
			const readLocal = () => {
				try {
					return window.localStorage.getItem(LOCAL_KEY) ?? void 0;
				} catch {
					return void 0;
				}
			};
			const writeLocal = (value) => {
				try {
					window.localStorage.setItem(LOCAL_KEY, value);
				} catch {
					/* 无痕模式 / 禁用存储：忽略，选择至少活在这一页里 */
				}
			};
			const readPair = () => {
				try {
					const raw = window.localStorage.getItem(PAIR_KEY);
					if (!raw) return {};
					const parsed = JSON.parse(raw);
					return {
						light: THEME_BY_ID[parsed?.light]?.colorScheme === "light" ? parsed.light : void 0,
						dark: THEME_BY_ID[parsed?.dark]?.colorScheme === "dark" ? parsed.dark : void 0
					};
				} catch {
					return {};
				}
			};
			const writePair = (lightId, darkId) => {
				try {
					window.localStorage.setItem(PAIR_KEY, JSON.stringify({ light: lightId, dark: darkId }));
				} catch {
					/* 忽略存储异常 */
				}
			};
			const persist = (value, localValue = value) => {
				writeLocal(localValue);
				const snapshot = scope.getSnapshot();
				if (snapshot.status !== "ready") {
					// 宿主没在服务这个命名空间（旧宿主 / 条目被禁用 / Config 少了 .volatile()）
					console.warn("[songgrid] 宿主命名空间未就绪（status=" + snapshot.status + "），本次只写本地");
					return;
				}
				if (snapshot.value?.theme === value) return;
				// 不吞失败：静默失败正是这个 bug 藏了两轮的原因。
				Promise.resolve(scope.set(THEME_FIELD, value)).then((accepted) => {
					if (accepted !== true) console.warn("[songgrid] 宿主未接受写入（accepted=" + accepted + "），本次只写本地");
				}, (error) => {
					console.warn("[songgrid] 宿主写入抛错，本次只写本地：", error);
				});
			};
			/**
			 * 我们自己设过的明暗方案 —— 用来把「我们设的」和「用户改的」分开。
			 *
			 * 为什么必须有这个标记：启动恢复时会 `theme.setTheme(变体对应的方案)`，
			 * 而那一刻官方的 active 方案还是**服务端存着的旧值**（比如夜墨=dark）。
			 * 下面的镜像监听若不加区分，就会把用户的「宣纸」当场写回「夜墨」——
			 * 实测复现：写入 song-grid-xuanzhi 后刷新，localStorage 变成 song-grid-yemo、
			 * 界面仍是深色。这正是 UI 冒烟抓到的第一条真 bug。
			 */
			let appliedScheme;
			const applyScheme = (scheme) => {
				appliedScheme = scheme;
				theme.setTheme(scheme);
			};
			/** 选择器行的唯一写入入口：变体 = 更新配对 + 叠层 + 明暗方案，内置 = 撤层 + 方案。 */
			const select = (id) => {
				const scheme = SONGGRID_VARIANTS[id];
				if (scheme !== void 0) {
					const nextLight = scheme === "light" ? id : activeLightId;
					const nextDark = scheme === "dark" ? id : activeDarkId;
					writePair(nextLight, nextDark);
					enableLayer(nextLight, nextDark);
					applyScheme(scheme);
					persist(id, id);
					return;
				}
				disableLayerNow();
				applyScheme(BUILTIN_ALL_IDS.has(id) ? id : DEFAULT_SELECTION);
				persist(DEFAULT_SELECTION);
			};
			const resolvePairFor = (value) => {
				const pair = readPair();
				let nextLight = pair.light ?? DEFAULT_LIGHT_ID;
				let nextDark = pair.dark ?? DEFAULT_DARK_ID;
				const scheme = SONGGRID_VARIANTS[value];
				if (scheme === "light") nextLight = value;
				if (scheme === "dark") nextDark = value;
				return { nextLight, nextDark, scheme };
			};
			/** 恢复：层挂不挂 + 记住的是哪个变体；内置偏好（含跟随系统）只在没记住变体时说了算。 */
			const restore = () => {
				if (layerOn()) return;
				const local = readLocal();
				if (local !== void 0) {
					// 本地有值就是终局：哪怕是 "system"，也不再让服务端的旧值翻回来。
					if (isSonggridSelection(local)) {
						const { nextLight, nextDark, scheme } = resolvePairFor(local);
						enableLayer(nextLight, nextDark);
						const current = theme.getTheme();
						// 只在官方偏好是「跟随系统」时才替它决定方案。用户显式选过 light/dark
						// （可能是另一台机器上挑的变体，已随设置落盘）就尊重它 —— 否则启动恢复
						// 会跟服务端的官方偏好互相覆盖，表现为「选了宣纸仍是夜墨」。
						if (scheme !== void 0 && current.preference === "system" && current.active.id !== scheme) {
							applyScheme(scheme);
						}
					}
					return;
				}
				const snapshot = scope.getSnapshot();
				if (snapshot.status !== "ready") return;
				const serverVal = snapshot.value?.theme;
				if (!isSonggridSelection(serverVal)) return;
				const { nextLight, nextDark, scheme } = resolvePairFor(serverVal);
				writePair(nextLight, nextDark);
				writeLocal(serverVal);
				enableLayer(nextLight, nextDark);
				const current = theme.getTheme();
				if (scheme !== void 0 && current.preference === "system" && current.active.id !== scheme) {
					applyScheme(scheme);
				}
			};
			const unsubscribe = scope.subscribe(restore);
			restore();

			ctx.effect(() => {
				const offChange = ctx.on("theme/change", () => {
					// 这里**故意不再**把「当前方案」镜像回 localStorage 的变体记录。
					// 曾经这么做，代价是启动时抢占：恢复读到的变体（宣纸）与官方偏好（夜墨=dark）
					// 不一致，镜像立刻把记忆改写成夜墨 —— 用户的选择被自己的看门狗改掉。
					// 官方偏好现在自己会落盘（loopback 入口下），明暗方案不需要我们替它记。
					syncStore();
				});
				return () => {
					offChange();
					unsubscribe();
					disableLayerNow();
				};
			}, "songgrid: theme lifecycle");

			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "songgrid",
				order: 11,
				store,
				inject: (actions) => {
					bound = actions;
					syncStore();
					return {
						faces: THEME_FACES,
						setTheme: (id) => {
							select(id);
						}
					};
				}
			}, ThemePickerRow));
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

