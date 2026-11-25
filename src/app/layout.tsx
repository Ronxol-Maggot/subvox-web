import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SubVox — Голосовой переводчик для игр",
  description: "Real-time перевод голоса в игровом чате. Говори на своём языке — игра слышит перевод. Слышишь игру — читаешь субтитры.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="border-b border-border/50 backdrop-blur sticky top-0 z-50 bg-background/80">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">
                SV
              </div>
              <span className="font-semibold text-xl tracking-tight">SubVox</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm">
              <Link href="/#how" className="hover:text-accent transition">Как работает</Link>
              <Link href="/features" className="hover:text-accent transition">Возможности</Link>
              <Link href="/blog" className="hover:text-accent transition">Блог</Link>
              <Link href="/updates" className="hover:text-accent transition">Обновления</Link>
              <Link href="/about" className="hover:text-accent transition">О программе</Link>
            </nav>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <a
                href="#download"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-5 py-2 rounded-full text-sm font-medium transition"
              >
                Скачать
              </a>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border/50 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-foreground/60">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div>
                <div className="font-semibold text-foreground">SubVox</div>
                <p className="mt-1">Голосовой переводчик для игрового чата</p>
                <p className="mt-2 text-xs">© 2026 FanFaraon · by FanFaraon · v1.7.0.1</p>
              </div>
              <div className="flex gap-8">
                <div>
                  <div className="font-medium text-foreground mb-2">Сайт</div>
                  <div className="flex flex-col gap-1">
                    <Link href="/features">Возможности</Link>
                    <Link href="/blog">Блог</Link>
                    <Link href="/updates">Обновления</Link>
                    <Link href="/about">О программе</Link>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-foreground mb-2">Поддержка</div>
                  <div className="flex flex-col gap-1">
                    <a href="https://discord.gg/Ju3Drjm4C" className="hover:text-accent" target="_blank" rel="noopener">Discord</a>
                    <a href="https://t.me/+2xl3k61jBdszYjEy" className="hover:text-accent" target="_blank" rel="noopener">Telegram</a>
                    <a href="#" className="hover:text-accent">Донат</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
