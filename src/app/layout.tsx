import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StayWorth — Hotel Reviews That Reward",
  description: "Discover verified hotel stays and earn rewards for thoughtful reviews.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
