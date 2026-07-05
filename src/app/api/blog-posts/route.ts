import { NextResponse } from "next/server";

// 博客 RSS feed
const BLOG_RSS_URL = "https://ybrc.byside.top/rss.xml";

export interface BlogPost {
  title: string;
  url: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  category?: string;
  cover?: string;
}

// 简易内存缓存（10 分钟）
let cache: { posts: BlogPost[]; ts: number } | null = null;
const CACHE_TTL = 10 * 60 * 1000;

// 兜底数据：RSS 抓取失败时使用
const fallbackPosts: BlogPost[] = [
  {
    title: "『节日』致伟大的父亲的一封信",
    url: "https://ybrc.byside.top/archives/20260621_1",
    excerpt:
      "在父亲节写给父亲的深情告白，以“肩膀”与“背影”贯穿，感恩父亲用岁月换来自己的成长。",
    date: "2026-06-21",
    category: "随笔",
  },
  {
    title: "『折腾日记』续-路由器漫游问题",
    url: "https://ybrc.byside.top/archives/20260510_2",
    excerpt: "继续折腾家庭网络，解决多 AP 之间的漫游切换问题。",
    date: "2026-05-10",
    category: "折腾日记",
  },
  {
    title: "『节日』母亲节快乐！",
    url: "https://ybrc.byside.top/archives/20260510_1",
    excerpt: "在母亲节写给妈妈的话，感谢她一路的陪伴与付出。",
    date: "2026-05-10",
    category: "节日",
  },
  {
    title: "『随笔』我的建站历程",
    url: "https://ybrc.byside.top/archives/20260504_1",
    excerpt: "回顾从零开始搭建个人博客与主页的历程，记录踩过的坑与收获。",
    date: "2026-05-04",
    category: "随笔",
  },
  {
    title: "『折腾日记』终于实现5GHz全屋覆盖了",
    url: "https://ybrc.byside.top/archives/20260412_1",
    excerpt: "折腾家庭网络，终于实现全屋 5GHz 信号覆盖，过程分享。",
    date: "2026-04-12",
    category: "折腾日记",
  },
  {
    title: "『MUSIC-爱的光芒』第一次写歌词",
    url: "https://ybrc.byside.top/archives/20260330_1",
    excerpt: "第一次尝试写歌词《爱的光芒》，记录创作心路。",
    date: "2026-03-30",
    category: "音乐",
  },
];

// 从归档 ID 中解析日期 YYYYMMDD[_n] => YYYY-MM-DD
function parseDateFromId(id: string): string | null {
  const m = id.match(/(\d{4})(\d{2})(\d{2})/);
  if (!m) return null;
  const [, y, mo, d] = m;
  return `${y}-${mo}-${d}`;
}

// RFC822 日期 => YYYY-MM-DD
function parsePubDate(s: string): string | null {
  try {
    const d = new Date(s);
    if (isNaN(d.getTime())) return null;
    const y = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    const da = String(d.getDate()).padStart(2, "0");
    return `${y}-${mo}-${da}`;
  } catch {
    return null;
  }
}

// 清理 HTML：去标签 + telemetry img + 实体解码
function cleanHtml(html: string): string {
  return html
    .replace(/<img[^>]*>/gi, "") // 去图片(含 telemetry)
    .replace(/<[^>]+>/g, "") // 去 HTML 标签
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 从 RSS XML 中解析文章列表
function parseRss(xml: string): BlogPost[] {
  const posts: BlogPost[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let m: RegExpExecArray | null;

  while ((m = itemRe.exec(xml)) !== null) {
    const body = m[1];

    // 标题
    const titleM = body.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/);
    const titleRaw = body.match(/<title>([\s\S]*?)<\/title>/);
    const title = (titleM?.[1] ?? titleRaw?.[1] ?? "").trim();
    if (!title) continue;

    // 链接
    const linkM = body.match(/<link>([^<]+)<\/link>/);
    const url = linkM?.[1]?.trim() ?? "";
    if (!url) continue;

    // 摘要
    const descM = body.match(
      /<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/
    );
    const descRaw = body.match(/<description>([\s\S]*?)<\/description>/);
    const excerpt = cleanHtml(descM?.[1] ?? descRaw?.[1] ?? "");

    // 日期：优先 pubDate，兜底从 guid/链接解析
    const pubM = body.match(/<pubDate>([^<]+)<\/pubDate>/);
    const guidM = body.match(/<guid[^>]*>([^<]+)<\/guid>/);
    const date =
      (pubM && parsePubDate(pubM[1])) ||
      (guidM && parseDateFromId(guidM[1])) ||
      (linkM && parseDateFromId(linkM[1])) ||
      "";

    // 分类
    const catM = body.match(/<category>([^<]+)<\/category>/);
    const category = catM?.[1]?.trim();

    // 封面图
    const encM = body.match(/<enclosure[^>]*url="([^"]+)"/);
    const cover = encM?.[1]?.replace(/&amp;/g, "&");

    posts.push({
      title,
      url,
      excerpt: excerpt.slice(0, 200),
      date,
      category,
      cover,
    });

    if (posts.length >= 12) break;
  }

  return posts;
}

export async function GET() {
  // 命中缓存
  if (cache && Date.now() - cache.ts < CACHE_TTL) {
    return NextResponse.json({ posts: cache.posts, cached: true, source: "rss" });
  }

  try {
    // 直接 fetch RSS XML（比 page_reader 更快更可靠）
    const res = await fetch(BLOG_RSS_URL, {
      cache: "no-store",
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    });

    if (!res.ok) {
      throw new Error(`RSS fetch failed: ${res.status}`);
    }

    const xml = await res.text();
    let posts = parseRss(xml);

    if (posts.length === 0) {
      posts = fallbackPosts;
      cache = { posts, ts: Date.now() };
      return NextResponse.json(
        { posts, cached: false, source: "fallback" },
        { status: 200 }
      );
    }

    cache = { posts, ts: Date.now() };
    return NextResponse.json({ posts, cached: false, source: "rss" });
  } catch {
    // 失败时返回兜底数据
    cache = { posts: fallbackPosts, ts: Date.now() };
    return NextResponse.json(
      { posts: fallbackPosts, cached: false, source: "fallback" },
      { status: 200 }
    );
  }
}
