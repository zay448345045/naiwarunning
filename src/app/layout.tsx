import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { withBasePath } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "奶蛙快跑 · 阳光漫游 复刻版",
  description: "致敬原作的 3D 三车道无尽跑酷：十国地图、四十余套换装、车顶冲刺与追兵机制，全部代码重写的复刻版。",
  keywords: ["奶蛙快跑", "跑酷", "3D", "Endless Runner", "阳光漫游"],
  icons: {
    icon: withBasePath("/logo.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
