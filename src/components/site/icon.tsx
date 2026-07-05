"use client";

import {
  Tv,
  Github,
  Music,
  MessageCircle,
  Mail,
  Box,
  BookOpen,
  Compass,
  Gamepad2,
  Swords,
  GraduationCap,
  MessagesSquare,
  Heart,
  Sparkles,
  Hammer,
  Rocket,
  Code,
  Sun,
  Moon,
  Menu,
  X,
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Send,
  Quote,
  Zap,
  Star,
  CheckCircle2,
  Circle,
  Loader2,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Tv,
  Github,
  Music,
  MessageCircle,
  Mail,
  Box,
  BookOpen,
  Compass,
  Gamepad2,
  Swords,
  GraduationCap,
  MessagesSquare,
  Heart,
  Sparkles,
  Hammer,
  Rocket,
  Code,
  Sun,
  Moon,
  Menu,
  X,
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Send,
  Quote,
  Zap,
  Star,
  CheckCircle2,
  Circle,
  Loader2,
};

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 2 }: IconProps) {
  const Cmp = iconMap[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} />;
}
