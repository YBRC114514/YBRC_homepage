"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Mail } from "lucide-react";
import { siteConfig, navItems } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-auto border-t border-border/60 bg-card/50">
      {/* 顶部装饰条 */}
      <div className="h-1 bg-sunrise" />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* 品牌 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-xl overflow-hidden ring-1 ring-border/40 shadow-md bg-background">
                <img
                  src="/shark.png"
                  alt="logo"
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="leading-none">
                <p className="text-sm font-bold">{siteConfig.name}</p>
                <p className="text-[10px] text-muted-foreground tracking-wider">
                  拥抱日出，也拥抱生活
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* 导航 */}
          <div>
            <p className="text-xs font-semibold text-foreground mb-3">快速导航</p>
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系 */}
          <div>
            <p className="text-xs font-semibold text-foreground mb-3">联系与站点</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  拥抱日出的小屋（博客）
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-xs text-muted-foreground">
            <span>
              © {siteConfig.buildYear}-{year} {siteConfig.copyright}. 保留所有权利。
            </span>
            <a
              href="https://icp.gov.moe/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {siteConfig.icp}
            </a>
          </div>

          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            aria-label="回到顶部"
          >
            回到顶部
            <span className="grid place-items-center h-7 w-7 rounded-full border border-border/60 bg-background">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
