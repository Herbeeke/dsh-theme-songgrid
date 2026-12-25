// 把新生成的 8 套宋画山水 data URI 同步进 lib/client.js 对应的背景规则。
//
// 所有规则均按选择器锚点定位，且校验 scrim 颜色前缀，防止写错槽位。

import { readFileSync, writeFileSync } from "node:fs";

const base = new URL("./", import.meta.url);
const clientPath = new URL("./lib/client.js", base);

const SLOTS = [
	{
		label: "夜墨",
		asset: "assets/ink-night.uri.txt",
		selector: 'html[data-songgrid-theme="on"] body::before {',
		scrim: "rgba(10, 14, 19",
	},
	{
		label: "宣纸",
		asset: "assets/celadon.uri.txt",
		selector: 'html[data-songgrid-theme="on"] body:not([data-ds-dark-theme])::before {',
		scrim: "rgba(250, 248, 242",
	},
	{
		label: "竹素",
		asset: "assets/bamboo-mist.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-light="song-grid-zhusu"] body:not([data-ds-dark-theme])::before {',
		scrim: "rgba(243, 246, 242",
	},
	{
		label: "藕荷",
		asset: "assets/lotus-mist.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-light="song-grid-ouhe"] body:not([data-ds-dark-theme])::before {',
		scrim: "rgba(247, 243, 245",
	},
	{
		label: "绢帛",
		asset: "assets/silk-scroll.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-light="song-grid-juanbo"] body:not([data-ds-dark-theme])::before {',
		scrim: "rgba(246, 240, 228",
	},
	{
		label: "松烟",
		asset: "assets/pine-soot.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-songyan"] body[data-ds-dark-theme]::before {',
		scrim: "rgba(18, 15, 12",
	},
	{
		label: "幽篁",
		asset: "assets/dark-bamboo.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-youhuang"] body[data-ds-dark-theme]::before {',
		scrim: "rgba(11, 18, 15",
	},
	{
		label: "紫宸",
		asset: "assets/indigo-night.uri.txt",
		selector: 'html[data-songgrid-theme="on"][data-songgrid-dark="song-grid-zichen"] body[data-ds-dark-theme]::before {',
		scrim: "rgba(15, 13, 21",
	},
];

/** 取出以 selector 开头的那条规则块（到最近的 `\n}` 为止）。 */
function ruleBlock(src, selector) {
	const start = src.indexOf(selector);
	if (start < 0) throw new Error(`找不到规则：${selector}`);
	const end = src.indexOf("\n}", start);
	if (end < 0) throw new Error(`规则没有闭合：${selector}`);
	return { start, end: end + 2, text: src.slice(start, end + 2) };
}

/** 把一块规则里唯一的 data-uri url 换成 next，返回新的整块文本。 */
function swapUrl(block, next, label) {
	const hits = [...block.matchAll(/url\("(data:image\/svg\+xml,[^"]*)"\)/g)];
	if (hits.length !== 1) {
		throw new Error(`${label}：期望恰好 1 个 data-uri 背景，实际 ${hits.length} 个`);
	}
	return block.replace(hits[0][0], `url("${next}")`);
}

let src = readFileSync(clientPath, "utf8");
const edits = [];
const summary = [];

for (const slot of SLOTS) {
	const uri = readFileSync(new URL(`./${slot.asset}`, base), "utf8").trim();
	const block = ruleBlock(src, slot.selector);
	if (!block.text.includes(slot.scrim)) {
		throw new Error(`${slot.label} 规则里没找到预期 scrim (${slot.scrim})，结构可能变了`);
	}
	edits.push({ ...block, text: swapUrl(block.text, uri, slot.label) });
	summary.push(`${slot.label} ${Buffer.byteLength(uri)}B`);
}

// 先替换靠后的块，避免前面的长度变化影响后面的下标
edits.sort((a, b) => b.start - a.start);
for (const e of edits) src = src.slice(0, e.start) + e.text + src.slice(e.end);

writeFileSync(clientPath, src);
console.log(`ok  replace-uris: ${summary.join(" · ")}`);
