"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { aboutTags, milestones, skills, siteConfig } from "@/lib/site-data";

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="absolute inset-0 -z-10 bg-sunrise-soft" />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          eyebrow="ABOUT"
          title="关于我"
          desc="一些关于我自己的小事，希望能让你更了解拥抱日出～"
          icon="Heart"
        />

        <div className="grid lg:grid-cols-5 gap-5 sm:gap-6">
          {/* 左：自我介绍 + 标签 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 rounded-3xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="relative h-14 w-14 rounded-2xl overflow-hidden ring-2 ring-background shadow-md">
                <img
                  src="/shark.png"
                  alt={siteConfig.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {siteConfig.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {siteConfig.englishName} · 高中生
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-5">
              一位普普通通的高中生，喜欢分享与交流，爱听音乐、看罗战，沉迷{" "}
              <span className="font-semibold text-primary">MC</span> 与{" "}
              <span className="font-semibold text-primary">蛋仔</span>{" "}
              的学生党。想要成为拥有上万粉丝的{" "}
              <span className="font-semibold text-primary">UP 主</span>，
              在课余时间折腾网站、记录生活，希望被更多人看见。
            </p>

            {/* 信息条 */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <InfoRow icon="GraduationCap" label="身份" value="高中生" />
              <InfoRow icon="MapPin" label="坐标" value={siteConfig.location} />
              <InfoRow icon="Mail" label="邮箱" value={siteConfig.email} />
              <InfoRow icon="Heart" label="状态" value="持续折腾中" />
            </div>

            {/* 标签 */}
            <div className="mt-auto">
              <p className="text-xs font-medium text-muted-foreground mb-2.5">
                标签
              </p>
              <div className="flex flex-wrap gap-2">
                {aboutTags.map((t) => (
                  <motion.span
                    key={t.label}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-primary/40 hover:bg-accent transition-colors"
                  >
                    <Icon name={t.icon} className="h-3.5 w-3.5 text-primary" />
                    {t.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 右：技能进度 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl border border-border/60 bg-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 mb-5">
              <Icon name="Zap" className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">兴趣 & 技能</h3>
            </div>
            <div className="space-y-4">
              {skills.map((s, i) => (
                <SkillBar key={s.name} {...s} delay={i * 0.1} />
              ))}
            </div>
            <p className="mt-5 text-[11px] text-muted-foreground/70 italic">
              * 数据仅供娱乐参考，认真你就输啦 (≧▽≦)
            </p>
          </motion.div>
        </div>

        {/* 时间线 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-6 rounded-3xl border border-border/60 bg-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Icon name="Sparkles" className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold">成长足迹</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative rounded-2xl border border-border/60 bg-secondary/40 p-4 hover:border-primary/40 hover:bg-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-sunrise text-white shadow-md">
                    <Icon name={m.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-background text-muted-foreground border border-border/60">
                    {m.time}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-foreground mb-1">
                  {m.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {m.desc}
                </p>
                {i < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 h-px w-4 bg-border/60" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-secondary/50 px-3 py-2.5">
      <Icon name={icon} className="h-4 w-4 text-primary shrink-0" />
      <div className="min-w-0">
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <p className="text-xs font-medium text-foreground truncate">{value}</p>
      </div>
    </div>
  );
}

function SkillBar({
  name,
  level,
  icon,
  color,
  delay,
}: {
  name: string;
  level: number;
  icon: string;
  color: string;
  delay: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium">
          <Icon name={icon} className="h-3.5 w-3.5 text-primary" />
          {name}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {level}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, var(--sunrise-2))`,
          }}
        />
      </div>
    </div>
  );
}
