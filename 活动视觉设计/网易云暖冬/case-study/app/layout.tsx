import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "黑胶转冬，暖声环绕｜网易云音乐 Case Study",
  description:
    "网易云音乐暖冬主题企划：从主视觉到数字体验、社交传播与线下延展。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
