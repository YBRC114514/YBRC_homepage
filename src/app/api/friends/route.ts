import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

// 博客友链页
const FRIENDS_PAGE_URL = "https://ybrc.byside.top/links";
const BLOG_ORIGIN = "https://ybrc.byside.top";
// 自己的站点（过滤掉，不展示在友链）
const SELF_URLS = ["ybrc.top", "ybrc.byside.top"];

export interface FriendLink {
  name: string;
  desc: string;
  url: string;
  avatar?: string;
}

// 简易内存缓存（30 分钟，友链变动少）
let cache: { friends: FriendLink[]; ts: number } | null = null;
const CACHE_TTL = 30 * 60 * 1000;

// 兜底数据：友链页抓取失败时使用
const fallbackFriends: FriendLink[] = [
  {
    name: "fishcpy 的小屋",
    desc: "网站源码构建者，技术大佬",
    url: "https://www.fis.ink/",
  },
  {
    name: "Mete0r 的主页",
    desc: "简洁优雅的个人主页参考",
    url: "https://www.xscnet.cn/",
  },
  {
    name: "BySide Server",
    desc: "Minecraft 服务器官方站点",
    url: "https://ybrc.byside.top",
  },
  {
    name: "拥抱日出的小屋",
    desc: "我的个人博客，欢迎来访",
    url: "https://ybrc.byside.top",
  },
];

// HTML 实体解码
function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

// 判断是否为有效友链（过滤 CDN、统计、备案、自身站点等）
function isValidFriend(url: string): boolean {
  if (!url || !url.startsWith("http")) return false;
  const lower = url.toLowerCase();
  if (SELF_URLS.some((s) => lower.includes(s))) return false;
  // 过滤常见非友链域名（备案、统计、CDN、搜索等）
  const invalidPatterns = [
    "beian.miit.gov.cn",
    "beian.",
    "cdn.",
    "halo.run",
    "baidu",
    "google",
    "mi.com",
    "hm.baidu",
    "cnzz",
    "51.la",
    "cloudflare",
    "javascript:",
  ];
  return !invalidPatterns.some((p) => lower.includes(p));
}

// 补全相对路径头像为绝对路径
function normalizeAvatar(src: string): string {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  if (src.startsWith("//")) return `https:${src}`;
  if (src.startsWith("/")) return `${BLOG_ORIGIN}${src}`;
  return src;
}

// 清理友链名称（去掉副标题、域名后缀等）
function cleanName(name: string): string {
  // 去掉 " - 副标题" 形式
  let n = name.split(/\s*[-–—|]\s*/)[0].trim();
  // 去掉 "的博客/的小屋" 等后缀以保持简洁？保留原样更友好
  if (!n) n = name;
  return n;
}

// 从友链页 HTML 中解析友链列表
function parseFriends(html: string): FriendLink[] {
  const friends: FriendLink[] = [];
  const seen = new Set<string>();

  // 匹配友链卡片：<a href=URL target=_blank><img src=AVATAR alt=NAME></a>
  const cardRe =
    /<a[^>]*href="(https?:\/\/[^"]+)"[^>]*target="_blank"[^>]*>\s*<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/g;
  let m: RegExpExecArray | null;

  while ((m = cardRe.exec(html)) !== null) {
    const [, urlRaw, avatarRaw, nameRaw] = m;
    const url = decodeEntities(urlRaw);
    if (!isValidFriend(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);

    const name = cleanName(decodeEntities(nameRaw || "")) || new URL(url).hostname;
    const avatar = avatarRaw ? normalizeAvatar(decodeEntities(avatarRaw)) : undefined;

    friends.push({
      name,
      url,
      avatar,
      desc: "", // Halo 主题描述由 Alpine.js 动态渲染，HTML 中为空
    });

    if (friends.length >= 16) break;
  }

  return friends;
}

export async function GET() {
  // 命中缓存
  if (cache && Date.now() - cache.ts < CACHE_TTL) {
    return NextResponse.json({
      friends: cache.friends,
      cached: true,
      source: "links-page",
    });
  }

  try {
    const zai = await ZAI.create();
    const result = await zai.functions.invoke("page_reader", {
      url: FRIENDS_PAGE_URL,
    });

    const html: string = result?.data?.html ?? "";
    let friends = parseFriends(html);

    if (friends.length === 0) {
      friends = fallbackFriends;
      cache = { friends, ts: Date.now() };
      return NextResponse.json(
        { friends, cached: false, source: "fallback" },
        { status: 200 }
      );
    }

    cache = { friends, ts: Date.now() };
    return NextResponse.json({
      friends,
      cached: false,
      source: "links-page",
    });
  } catch {
    // 失败时返回兜底数据
    cache = { friends: fallbackFriends, ts: Date.now() };
    return NextResponse.json(
      { friends: fallbackFriends, cached: false, source: "fallback" },
      { status: 200 }
    );
  }
}
