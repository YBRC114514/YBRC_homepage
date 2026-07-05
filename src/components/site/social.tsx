"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { socialLinks } from "@/lib/site-data";

export function Social() {
  return (
    <section id="social" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="SOCIAL"
          title="社交与链接"
          desc="在这些地方都能找到我，欢迎来串门、交流、合作～"
          icon="MessagesSquare"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {socialLinks.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex items-center gap-4 sm:gap-5 rounded-2xl border border-border/60 bg-card p-5 sm:p-6 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-orange-500/10 overflow-hidden"
            >
              {/* 渐变光晕背景 */}
              <div
                className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`}
              />
              {/* 大图标 */}
              <div
                className={`relative grid place-items-center h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}
              >
                <Icon name={s.icon} className="h-8 w-8" strokeWidth={2} />
              </div>
              {/* 文字信息 */}
              <div className="relative flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {s.name}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1 mb-1">
                  {s.handle}
                </p>
                <p className="text-sm text-muted-foreground/80 line-clamp-1">
                  {s.desc}
                </p>
              </div>
              {/* 箭头 */}
              <ArrowUpRight className="relative h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
