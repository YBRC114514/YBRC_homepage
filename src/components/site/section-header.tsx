"use client";

import { motion } from "framer-motion";
import { Icon } from "./icon";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  desc?: string;
  icon?: string;
}

export function SectionHeader({ eyebrow, title, desc, icon }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center mb-10 sm:mb-14"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-border/60 glass px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
        {icon && <Icon name={icon} className="h-3.5 w-3.5 text-primary" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
        <span className="text-sunrise">{title}</span>
      </h2>
      {desc && (
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground">
          {desc}
        </p>
      )}
    </motion.div>
  );
}
