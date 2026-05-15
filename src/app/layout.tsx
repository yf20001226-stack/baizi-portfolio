import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "稗子 - 个人作品集",
  description: "用 AI 和自学能力，把想法做成作品。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}