import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Horizon | 旅行社交 App Case Study",
  description: "Horizon 旅行社交 App 产品设计案例，涵盖内容发现、旅行结伴、群聊协同、设计系统与活动运营。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
