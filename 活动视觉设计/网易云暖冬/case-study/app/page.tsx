import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "黑胶转冬，暖声环绕｜网易云音乐 Case Study",
  description:
    "网易云音乐暖冬主题企划：从活动主视觉、App 体验到 H5、社交分享与线下延展的完整作品集 Case Study。",
};

export default function Home() {
  return (
    <main className="portfolio-shell">
      <iframe
        className="portfolio-frame"
        src="/portfolio/index.html"
        title="黑胶转冬，暖声环绕——网易云音乐项目作品集"
      />
    </main>
  );
}
