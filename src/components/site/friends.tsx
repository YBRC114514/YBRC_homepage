"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { fallbackFriends, siteConfig } from "@/lib/site-data";

interface FriendLink {
  name: string;
  desc: string;
  url: string;
  avatar?: string;
}

// 友链站点图标取首字母作为兜底
function getInitial(name: string): string {
  const cleaned = name.replace(/[^\w\u4e00-\u9fa5]/g, "");
  return cleaned.charAt(0).toUpperCase() || "?";
}

// 根据站点名生成稳定的渐变色
const gradients = [
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
  "from-emerald-400 to-teal-500",
  "from-violet-400 to-purple-500",
  "from-sky-400 to-cyan-500",
  "from-fuchsia-400 to-pink-500",
  "from-lime-400 to-green-500",
  "from-yellow-400 to-amber-500",
];

function getGradient(_url: string, index: number): string {
  return gradients[index % gradients.length];
}

export function Friends() {
  const [friends, setFriends] = useState<FriendLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/friends", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled) {
          setFriends(data.friends ?? []);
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

  // 为无描述的友链生成兜底描述
  const displayFriends = (friends.length ? friends : fallbackFriends).map(
    (f) => ({
      ...f,
      desc:
        f.desc?.trim() ||
        `来自 ${(() => {
          try {
            return new URL(f.url).hostname.replace("www.", "");
          } catch {
            return f.name;
          }
        })()} 的站点`,
    })
  );

  return (
    <section id="friends" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="FRIENDS"
          title="友情链接"
          desc="来自「拥抱日出的小屋」博客的友链，自动同步～"
          icon="Heart"
        />

        {loading ? (
          <FriendsSkeleton />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayFriends.map((f, i) => {
              const grad = getGradient(f.url, i);
              return (
                <motion.a
                  key={f.url + i}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-orange-500/10 overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-sunrise opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />

                  <div className="flex items-center gap-3 mb-3">
                    {/* 头像（优先用真实头像，兜底用首字母渐变） */}
                    {f.avatar ? (
                      <span className="relative grid place-items-center h-11 w-11 rounded-2xl overflow-hidden shadow-md ring-1 ring-border/40 bg-secondary group-hover:scale-110 group-hover:rotate-6 transition-all">
                        <img
                          src={f.avatar}
                          alt={f.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            // 加载失败时隐藏 img，显示兜底（通过 data 属性触发）
                            (e.target as HTMLImageElement).style.display = "none";
                            const fallback = (e.target as HTMLImageElement)
                              .nextElementSibling;
                            if (fallback) {
                              (fallback as HTMLElement).style.display = "flex";
                            }
                          }}
                        />
                        <span
                          className={`absolute inset-0 hidden items-center justify-center text-white font-bold text-lg bg-gradient-to-br ${grad}`}
                        >
                          {getInitial(f.name)}
                        </span>
                      </span>
                    ) : (
                      <span
                        className={`grid place-items-center h-11 w-11 rounded-2xl bg-gradient-to-br ${grad} text-white shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all`}
                      >
                        <span className="text-lg font-bold">
                          {getInitial(f.name)}
                        </span>
                      </span>
                    )}
                    <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {f.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {f.desc}
                  </p>
                </motion.a>
              );
            })}
          </div>
        )}

        {/* 申请友链提示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 bg-secondary/30 px-6 py-5 text-center"
        >
          <p className="text-sm text-muted-foreground">
            想和 {siteConfig.name} 交换友链？欢迎在博客留言或邮件联系～
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            申请友链
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function FriendsSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col rounded-2xl border border-border/60 bg-card p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <Skeleton className="h-11 w-11 rounded-2xl" />
          </div>
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-3 w-full mb-1" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      ))}
    </div>
  );
}
