import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Rendering Strategies",
    default: "Rendering Strategies",
  },
  description:
    "This Next.js demo project showcases all major rendering strategies: Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), and Client-Side Rendering (CSR). Each page fetches data from public APIs to demonstrate the differences in data fetching, performance, and SEO impact. Learn when and why to use each rendering strategy in real-world scenarios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  container mx-auto `}
      >
        <Header />
        <main className="py-4">{children}</main>
      </body>
    </html>
  );
}
