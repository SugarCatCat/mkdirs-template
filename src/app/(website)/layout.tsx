import "@/styles/globals.css";

import {
  fontBricolageGrotesque as fontBricolage,
  fontSourceSans,
  fontSourceSerif,
  fontWorkSans,
} from "@/assets/fonts";
import { auth } from "@/auth";
import { Analytics } from "@/components/analytics/analytics";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { Toaster } from "@/components/ui/sonner";
import { constructMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";

export const metadata = constructMetadata();

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  // https://youtu.be/1MTyCvS05V4?t=21464
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-background antialiased",
          fontBricolage.className,
          // fontSourceSans.className,
          // fontSourceSerif.className,
          // fontWorkSans.className,
          fontSourceSerif.variable,
          fontSourceSans.variable,
          fontWorkSans.variable,
          fontBricolage.variable,
        )}
      >

        {/* 认证系统: 通过SessionProvider集成了NextAuth.js认证功能 */}
        <SessionProvider session={session}>
          {/* 主题管理: 使用ThemeProvider实现了深色/浅色主题切换 */}
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}

            {/* https://sonner.emilkowal.ski/toaster */}
            {/* 通知: 使用Toaster组件显示通知消息 */}
            <Toaster richColors position="top-right" offset={64} />

            {/* 指示器: 用于显示当前的Tailwind CSS主题, 仅在开发环境中显示 用于调试 */}
            <TailwindIndicator />

            {/* 分析追踪: 包含了Analytics组件用于数据分析 */}
            <Analytics />

          </ThemeProvider>
        </SessionProvider>
        
      </body>
    </html>
  );
}
