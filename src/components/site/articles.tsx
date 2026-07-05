"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, ArrowRight, Loader2 } from "lucide-react";
import { SectionHeader } from "./section-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/lib/site-data";

interface BlogPost {
  title: string;
  url: string;
  excerpt: string;
  date: string;
  category?: string;
}

function formatDate(d: string) {
  if (!d) return "";
  try {
    const date = new Date(d);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  } catch {
    return d;
  }
}

export function Articles() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/blog-posts", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled) {
          setPosts(data.posts ?? []);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = posts[0];
  const rest = posts.slice(1, 6);

  return (
    <section id="articles" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="ARTICLES"
          title="最新文章"
          desc="来自「拥抱日出的小屋」博客的近期更新，点击直达原文～"
          icon="BookOpen"
        />

        {loading ? (
          <ArticlesSkeleton />
        ) : posts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
            {/* 特色文章（大卡片） */}
            {featured && (
              <motion.a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-end min-h-[20rem] rounded-3xl overflow-hidden border border-border/60 bg-card p-6 sm:p-8 transition-all hover:border-primary/40 hover:shadow-2xl hover:shadow-orange-500/10"
              >
                {/* 背景图：优先用 RSS 封面图，兜底用渐变 */}
                {featured.cover ? (
                  <>
                    <img
                      src={featured.cover}
                      alt=""
                      className="absolute inset-0 -z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 -z-0 bg-gradient-to-br from-amber-400/90 via-orange-500/85 to-rose-500/90" />
                    <div className="absolute inset-0 bg-grid opacity-20 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  </>
                )}

                <div className="relative z-10 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                      <Calendar className="h-3 w-3" />
                      {formatDate(featured.date)}
                    </span>
                    {featured.category && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                        {featured.category}
                      </span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                      置顶
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 line-clamp-2 group-hover:underline decoration-2 underline-offset-4">
                    {featured.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed line-clamp-3 mb-4">
                    {featured.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                    阅读全文
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.a>
            )}

            {/* 文章列表 */}
            <div className="flex flex-col gap-3 sm:gap-4">
              {rest.map((p, i) => (
                <motion.a
                  key={p.url}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-start gap-3 sm:gap-4 rounded-2xl border border-border/60 bg-card p-4 sm:p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-orange-500/5"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Calendar className="h-3 w-3 text-amber-500" />
                      <span className="text-[11px] text-muted-foreground">
                        {formatDate(p.date)}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors mb-1">
                      {p.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {p.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-1" />
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* 查看全部 */}
        <div className="flex justify-center mt-10">
          <Button
            asChild
            variant="outline"
            className="rounded-full px-6 border-border/70 hover:border-primary/40 hover:bg-accent/50"
          >
            <a href={siteConfig.blog} target="_blank" rel="noopener noreferrer">
              <span>查看所有文章</span>
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ArticlesSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
      <Skeleton className="h-80 rounded-3xl" />
      <div className="flex flex-col gap-3 sm:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-20 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mb-3" />
      <p className="text-muted-foreground">暂无法加载文章，请稍后再试～</p>
    </div>
  );
}
