import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";
import { siteConfig } from "@/lib/site-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.homepage),
  title: `${siteConfig.name} · ${siteConfig.englishName}`,
  description: siteConfig.description,
  keywords: [
    siteConfig.name,
    "个人主页",
    "导航站",
    "博客",
    "高中生",
    "Bilibili",
    "Minecraft",
    "蛋仔派对",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: "/shark.png",
    apple: "/shark.png",
  },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.englishName}`,
    description: siteConfig.description,
    url: siteConfig.homepage,
    siteName: siteConfig.name,
    type: "website",
    images: ["/shark.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.englishName}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ed" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1410" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
