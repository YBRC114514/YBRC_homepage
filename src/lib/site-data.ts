// 拥抱日出 - 个人主页站点数据

export const siteConfig = {
  name: "拥抱日出",
  englishName: "Embrace Sunrise",
  greeting: "你好",
  emoji: "👋",
  tagline: "一位普普通通的高中生，想成为拥有上万粉丝的 UP 主",
  description:
    "喜欢分享与交流，爱听音乐、看罗战，沉迷 MC 与蛋仔的学生党。在这里可以找到拥抱日出的所有站点与作品。",
  location: "福建",
  blog: "https://ybrc.byside.top",
  homepage: "https://www.ybrc.top",
  email: "yongbaorichu@ybrc.top",
  icp: "萌ICP备20246686号",
  copyright: "拥抱日出",
  buildYear: 2024,
} as const;

// 社交链接
export interface SocialLink {
  name: string;
  desc: string;
  url: string;
  icon: string; // lucide icon name
  color: string; // tailwind gradient classes
  handle: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: "QQ",
    desc: "即时联系 · 交个朋友",
    url: "https://qm.qq.com/cgi-bin/qm/qr?k=&uin=3401256309",
    icon: "MessageCircle",
    color: "from-sky-400 to-cyan-500",
    handle: "3401256309",
  },
  {
    name: "Email",
    desc: "邮件往来 · 合作交流",
    url: `mailto:${siteConfig.email}`,
    icon: "Mail",
    color: "from-amber-500 to-orange-500",
    handle: siteConfig.email,
  },
];

// 项目/站点
export interface ProjectItem {
  title: string;
  desc: string;
  url: string;
  tag: string;
  icon: string;
  gradient: string;
  status: "online" | "wip" | "planned";
}

export const projects: ProjectItem[] = [
  {
    title: "拥抱日出的小屋",
    desc: "我的个人博客，记录生活与技术，分享所思所想。基于 Halo 构建，搭载评论与搜索。",
    url: "https://ybrc.byside.top",
    tag: "博客",
    icon: "BookOpen",
    gradient: "from-emerald-500 to-teal-500",
    status: "online",
  },
  {
    title: "拥抱日出的主页",
    desc: "你正在访问的导航站，汇集拥抱日出的所有站点与社交链接，一站式入口。",
    url: "https://www.ybrc.top",
    tag: "导航",
    icon: "Compass",
    gradient: "from-amber-500 to-orange-500",
    status: "online",
  },
];

// 友情链接（兜底数据，正常运行时由 /api/friends 从博客友链页自动抓取替换）
export interface FriendLink {
  name: string;
  desc: string;
  url: string;
  avatar?: string;
}

export const fallbackFriends: FriendLink[] = [
  {
    name: "fishcpy 的小屋",
    desc: "网站源码构建者，技术大佬",
    url: "https://www.fis.ink/",
  },
  {
    name: "Mete0r 的主页",
    desc: "简洁优雅的个人主页参考",
    url: "https://xscnet.cn/",
  },
  {
    name: "BySide Server",
    desc: "Minecraft 服务器官方站点",
    url: "https://ybrc.byside.top",
  },
  {
    name: "拥抱日出的小屋",
    desc: "我的个人博客，欢迎来访",
    url: "https://ybrc.byside.top",
  },
];

// 关于我 - 标签
export const aboutTags: { label: string; icon: string }[] = [
  { label: "高中生", icon: "GraduationCap" },
  { label: "分享交流", icon: "MessagesSquare" },
  { label: "听音乐", icon: "Music" },
  { label: "看罗战", icon: "Swords" },
  { label: "玩 MC", icon: "Box" },
  { label: "蛋仔派对", icon: "Gamepad2" },
  { label: "想做 UP 主", icon: "Tv" },
  { label: "热爱生活", icon: "Heart" },
];

// 关于我 - 时间线/里程碑
export interface Milestone {
  time: string;
  title: string;
  desc: string;
  icon: string;
}

export const milestones: Milestone[] = [
  {
    time: "现在",
    title: "高二在读 · 持续折腾",
    desc: "平衡学业与兴趣，运营博客与站点，努力向 UP 主目标前进。",
    icon: "Sparkles",
  },
  {
    time: "近期",
    title: "搭建个人主页与博客",
    desc: "从导航站到博客小屋，逐步构建属于自己的网络小天地。",
    icon: "Hammer",
  },
  {
    time: "日常",
    title: "MC & 蛋仔 · 游戏时光",
    desc: "在 BySide 服务器与好友生存建造，蛋仔派对闯关不停歇。",
    icon: "Gamepad2",
  },
  {
    time: "未来",
    title: "成为万粉 UP 主",
    desc: "用心做内容，分享生活与技术，希望被更多人看见。",
    icon: "Rocket",
  },
];

// 技能/兴趣进度（趣味展示）
export interface SkillItem {
  name: string;
  level: number;
  icon: string;
  color: string;
}

export const skills: SkillItem[] = [
  { name: "MC 建造", level: 88, icon: "Box", color: "var(--sunrise-1)" },
  { name: "蛋仔闯关", level: 92, icon: "Gamepad2", color: "var(--sunrise-3)" },
  { name: "听歌识曲", level: 95, icon: "Music", color: "var(--sunrise-2)" },
  { name: "折腾网站", level: 72, icon: "Code", color: "var(--sunrise-4)" },
  { name: "分享日常", level: 85, icon: "Heart", color: "var(--sunrise-5)" },
];

// 导航
export const navItems = [
  { label: "首页", href: "#home" },
  { label: "社交", href: "#social" },
  { label: "项目", href: "#projects" },
  { label: "文章", href: "#articles" },
  { label: "关于", href: "#about" },
  { label: "友链", href: "#friends" },
] as const;
