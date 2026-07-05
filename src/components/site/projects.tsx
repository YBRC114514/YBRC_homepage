"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { projects, type ProjectItem } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const statusMap: Record<
  ProjectItem["status"],
  { label: string; icon: typeof CheckCircle2; className: string }
> = {
  online: { label: "已上线", icon: CheckCircle2, className: "text-emerald-500" },
  wip: { label: "开发中", icon: Loader2, className: "text-amber-500" },
  planned: { label: "规划中", icon: Circle, className: "text-muted-foreground" },
};

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28 scroll-mt-20">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10 bg-sunrise-soft" />

      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="PROJECTS"
          title="我的项目"
          desc="拥抱日出的所有站点与小项目，一站直达～"
          icon="Compass"
        />

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {projects.map((p, i) => {
            const st = statusMap[p.status];
            const disabled = p.url === "#";
            return (
              <motion.a
                key={p.title}
                href={disabled ? undefined : p.url}
                target={disabled ? undefined : "_blank"}
                rel={disabled ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-border/60 bg-card overflow-hidden transition-all",
                  disabled
                    ? "cursor-default"
                    : "hover:border-primary/40 hover:shadow-xl hover:shadow-orange-500/10"
                )}
              >
                {/* 顶部渐变条 */}
                <div className={cn("h-1.5 bg-gradient-to-r", p.gradient)} />

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={cn(
                        "grid place-items-center h-12 w-12 rounded-2xl bg-gradient-to-br text-white shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300",
                        p.gradient
                      )}
                    >
                      <Icon name={p.icon} className="h-6 w-6" />
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-accent",
                        st.className
                      )}
                    >
                      <st.icon
                        className={cn(
                          "h-3 w-3",
                          p.status === "wip" && "animate-spin"
                        )}
                      />
                      {st.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-secondary text-secondary-foreground">
                      {p.tag}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                    {p.desc}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground/70">
                      {disabled ? "敬请期待" : "点击访问"}
                    </span>
                    {!disabled && (
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    )}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
