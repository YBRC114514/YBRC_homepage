"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { navItems, siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 滚动高亮当前分区
  useEffect(() => {
    const ids = navItems.map((n) => n.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "py-2"
          : "py-3 sm:py-4"
      )}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-2xl px-3 sm:px-4 py-2 transition-all duration-300",
            scrolled
              ? "glass border border-border/60 shadow-lg shadow-black/5"
              : "border border-transparent"
          )}
        >
          {/* Logo */}
          <button
            onClick={() => handleNav("#home")}
            className="flex items-center gap-2 group"
          >
            <span className="relative grid place-items-center h-9 w-9 rounded-xl overflow-hidden ring-1 ring-border/40 shadow-md shadow-orange-500/20 bg-background">
              <img
                src="/shark.png"
                alt="logo"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-sm font-bold text-foreground">
                {siteConfig.name}
              </span>
              <span className="text-[10px] text-muted-foreground tracking-wider">
                拥抱日出，也拥抱生活
              </span>
            </span>
          </button>

          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className={cn(
                  "relative px-3 py-1.5 text-sm rounded-full transition-colors",
                  active === item.href.replace("#", "")
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active === item.href.replace("#", "") && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-sunrise shadow-sm shadow-orange-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* 右侧操作 */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-sunrise text-white hover:opacity-90 shadow-md shadow-orange-500/20"
            >
              <a href={siteConfig.blog} target="_blank" rel="noopener noreferrer">
                <span>访问博客</span>
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-9 w-9 rounded-full"
              onClick={() => setOpen((v) => !v)}
              aria-label="菜单"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* 移动端菜单 */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden mt-2"
            >
              <div className="glass border border-border/60 rounded-2xl p-2 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNav(item.href)}
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-colors",
                      active === item.href.replace("#", "")
                        ? "bg-sunrise text-white"
                        : "text-foreground hover:bg-accent"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </button>
                ))}
                <a
                  href={siteConfig.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm text-foreground hover:bg-accent"
                >
                  <span>访问博客</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
