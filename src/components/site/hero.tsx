"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, MapPin, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* ===== 日出动态背景 ===== */}
      <SunriseBackground />

      {/* ===== 内容 ===== */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-4 text-center"
      >
        {/* 头像 */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <div className="relative">
            {/* 旋转光芒 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 -m-10 grid place-items-center pointer-events-none"
            >
              <svg width="260" height="260" viewBox="0 0 260 260" className="opacity-40">
                {Array.from({ length: 12 }).map((_, i) => (
                  <line
                    key={i}
                    x1="130"
                    y1="20"
                    x2="130"
                    y2="46"
                    stroke="url(#rayGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    transform={`rotate(${i * 30} 130 130)`}
                  />
                ))}
                <defs>
                  <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            {/* 光晕 */}
            <div className="absolute inset-0 -m-6 rounded-full bg-sunrise opacity-30 blur-2xl animate-pulse-glow" />
            <div className="absolute inset-0 -m-3 rounded-full bg-sunrise opacity-20 blur-xl" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-36 w-36 sm:h-44 sm:w-44 rounded-full overflow-hidden ring-4 ring-background/80 shadow-2xl shadow-orange-500/40"
            >
              <img
                src="/shark.png"
                alt={`${siteConfig.name} 的头像`}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* 问候 */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 glass px-4 py-1.5 text-sm text-muted-foreground mb-5"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>欢迎来到 {siteConfig.name} 的小天地</span>
        </motion.div>

        {/* 名字 */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4"
        >
          <span className="text-sunrise animate-gradient">
            {siteConfig.name}
          </span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-foreground/75 max-w-2xl mx-auto mb-2"
        >
          {siteConfig.greeting}
          {siteConfig.emoji}，我是{" "}
          <span className="font-bold text-foreground">{siteConfig.name}</span>
        </motion.p>

        <motion.p
          variants={item}
          className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto mb-7"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* 引言 */}
        <motion.div
          variants={item}
          className="mx-auto max-w-2xl mb-8 rounded-2xl glass border border-border/60 px-6 py-4 text-center"
        >
          <Quote className="h-5 w-5 mx-auto mb-2 text-amber-500/70" />
          <p className="text-sm sm:text-base text-muted-foreground italic leading-relaxed">
            拥抱日出，也拥抱生活；贩卖日落，也贩卖好的心情。
          </p>
        </motion.div>

        {/* 按钮 */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
        >
          <Button
            asChild
            size="lg"
            className="bg-sunrise text-white hover:opacity-90 shadow-lg shadow-orange-500/25 rounded-full px-6"
          >
            <a href={siteConfig.blog} target="_blank" rel="noopener noreferrer">
              <span>访问我的博客</span>
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-6 border-border/70 hover:border-primary/40 hover:bg-accent/50"
          >
            <a href="#about">
              <span>关于我</span>
            </a>
          </Button>
        </motion.div>

        {/* 元信息 */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-amber-500" />
            {siteConfig.location}
          </span>
        </motion.div>
      </motion.div>

      {/* 向下滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 text-muted-foreground/70"
        >
          <span className="text-[10px] tracking-widest">SCROLL</span>
          <div className="h-9 w-5 rounded-full border-2 border-current/40 flex items-start justify-center p-1">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ===== 日出动态背景组件 ===== */
function SunriseBackground() {
  return (
    <div className="absolute inset-0 -z-0 overflow-hidden">
      {/* 天空渐变 */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-100 via-rose-50 to-background dark:from-[#2a1a14] dark:via-[#1f1611] dark:to-background" />

      {/* 网格纹理 */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* 太阳 */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute left-1/2 -translate-x-1/2 top-[18%] sm:top-[14%]"
      >
        <div className="relative">
          {/* 光芒 */}
          <div className="absolute inset-0 -m-20 rounded-full bg-amber-400/20 blur-3xl animate-pulse-glow" />
          <div className="absolute inset-0 -m-12 rounded-full bg-orange-400/30 blur-2xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="relative h-40 w-40 sm:h-52 sm:w-52 rounded-full bg-gradient-to-b from-amber-300 via-orange-400 to-rose-400 shadow-[0_0_120px_30px_rgba(251,146,60,0.35)]"
          >
            <div className="absolute inset-3 rounded-full bg-gradient-to-b from-amber-200/60 to-transparent" />
          </motion.div>
        </div>
      </motion.div>

      {/* 云朵 */}
      <Cloud className="left-[8%] top-[28%] text-white/70" delay={0} duration={50} />
      <Cloud className="right-[10%] top-[24%] text-white/60 scale-75" delay={3} duration={60} />
      <Cloud className="left-[20%] top-[40%] text-white/50 scale-50" delay={6} duration={45} />

      {/* 地平线 */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-background to-transparent" />

      {/* 远山剪影 */}
      <svg
        className="absolute bottom-0 inset-x-0 w-full h-32 sm:h-40 text-foreground/5"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,200 L0,120 Q150,60 300,100 T600,90 T900,110 T1200,80 L1200,200 Z" />
        <path
          className="text-foreground/8"
          d="M0,200 L0,150 Q200,100 400,130 T800,120 T1200,140 L1200,200 Z"
          fill="currentColor"
        />
      </svg>

      {/* 漂浮粒子 */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-amber-400/60"
          style={{
            left: `${15 + i * 14}%`,
            bottom: "20%",
          }}
          animate={{
            y: [0, -60, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Cloud({
  className,
  delay,
  duration,
}: {
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className ?? ""}`}
      animate={{ x: [0, 40, 0] }}
      transition={{
        duration: duration ?? 50,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      <svg width="120" height="60" viewBox="0 0 120 60" fill="currentColor">
        <ellipse cx="40" cy="40" rx="36" ry="18" />
        <ellipse cx="70" cy="34" rx="28" ry="16" />
        <ellipse cx="90" cy="42" rx="22" ry="13" />
      </svg>
    </motion.div>
  );
}
