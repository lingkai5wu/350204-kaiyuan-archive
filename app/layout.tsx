import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "350204.xyz";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "开元地方志｜350204.xyz";
  const description = "循着历史行政区代码350204，重访厦门原开元区的街巷、湖湾、山色与城市记忆。";

  return {
    title,
    description,
    keywords: ["厦门", "开元区", "350204", "思明区", "厦门地方志", "开元路"],
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      title,
      description,
      url: origin,
      siteName: "开元地方志",
      locale: "zh_CN",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1536, height: 864, alt: "开元，不止一条路" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
