import katex from "katex";
import type { HastPluginDefinition } from "satteri";

/**
 * KaTeX 渲染插件（对应 rehype-katex 的职责）。
 * satteri 的 math 特性负责解析 $...$ / $$...$$（与 remark-math 同语义），
 * 生成 <code class="language-math math-inline|math-display">，
 * 本插件将其替换为 KaTeX 渲染后的 HTML。
 */
export function satteriKatexPlugin(): HastPluginDefinition {
	return {
		name: "cactus-katex",
		element: {
			filter: ["code"],
			visit(node, ctx) {
				const className = node.properties?.className;
				if (!Array.isArray(className)) return;

				const display = className.includes("math-display");
				if (!display && !className.includes("math-inline")) return;

				const expression = ctx.textContent(node);
				const html = katex.renderToString(expression, {
					displayMode: display,
					throwOnError: false,
					strict: "ignore",
					output: "html",
				});
				ctx.replaceNode(node, { type: "raw", value: html });
			},
		},
	};
}
