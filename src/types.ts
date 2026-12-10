export interface SiteConfig {
	author: string;
	/** GitHub Issues 评论配置；不配置则不渲染评论区 */
	comments?: CommentsConfig;
	date: {
		options: Intl.DateTimeFormatOptions;
	};
	description: string;
	lang: string;
  ogLocale: string;
  showLogo: boolean;
	title: string;
	url: string;
}

export interface CommentsConfig {
	/** 存放评论 issue 的仓库，格式 owner/repo */
	repo: string;
	/** 未指定 issue 编号时，用页面哪个属性匹配 issue，默认 pathname */
	issueTerm?: "og:title" | "pathname" | "title" | "url";
	/** utterances 用来查找/创建 issue 的标签，默认 utterances */
	label?: string;
	/** 浅色主题，默认 github-light */
	theme?: string;
	/** 深色主题，默认 github-dark */
	darkTheme?: string;
}

export interface PaginationLink {
	srLabel?: string;
	text?: string;
	url: string;
}

export interface SiteMeta {
	articleDate?: string | undefined;
	description?: string;
	ogImage?: string | undefined;
	title: string;
}

/** Webmentions */
export interface WebmentionsFeed {
	children: WebmentionsChildren[];
	name: string;
	type: string;
}

export interface WebmentionsCache {
	children: WebmentionsChildren[];
	lastFetched: null | string;
}

export interface WebmentionsChildren {
	author: Author | null;
	content?: Content | null;
	"mention-of": string;
	name?: null | string;
	photo?: null | string[];
	published?: null | string;
	rels?: Rels | null;
	summary?: Summary | null;
	syndication?: null | string[];
	type: string;
	url: string;
	"wm-id": number;
	"wm-private": boolean;
	"wm-property": string;
	"wm-protocol": string;
	"wm-received": string;
	"wm-source": string;
	"wm-target": string;
}

export interface Author {
	name: string;
	photo: string;
	type: string;
	url: string;
}

export interface Content {
	"content-type": string;
	html: string;
	text: string;
	value: string;
}

export interface Rels {
	canonical: string;
}

export interface Summary {
	"content-type": string;
	value: string;
}

export type AdmonitionType = "tip" | "note" | "important" | "caution" | "warning";
