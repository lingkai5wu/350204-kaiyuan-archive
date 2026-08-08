import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const title = "开元地方志｜厦门原开元区城市记忆";
const description = "循着历史行政区划代码350204，重访厦门原开元区的骑楼街巷、筼筜湖湾、山石文脉与城市记忆。";

export const metadata: Metadata = {
  metadataBase: new URL("https://350204.xyz"),
  title,
  description,
  keywords: ["厦门", "开元区", "350204", "思明区", "厦门地方志", "开元路", "筼筜湖", "百家村"],
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  openGraph: {
    title,
    description,
    url: "https://350204.xyz",
    siteName: "开元地方志 · 350204.xyz",
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/og.jpg", width: 1536, height: 864, alt: "开元，不止一条路——厦门原开元区城市记忆" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073e4a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
