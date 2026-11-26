"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const pathname = usePathname();
  const isEn = pathname.startsWith("/en");

  const nav = isEn
    ? [
        { href: "/en#how", label: "How it works" },
        { href: "/en/features", label: "Features" },
        { href: "/en/blog", label: "Blog" },
        { href: "/en/updates", label: "Updates" },
        { href: "/en/about", label: "About" },
      ]
    : [
        { href: "/#how", label: "Как работает" },
        { href: "/features", label: "Возможности" },
        { href: "/blog", label: "Блог" },
        { href: "/updates", label: "Обновления" },
        { href: "/about", label: "О программе" },
      ];

  const logoHref = isEn ? "/en" : "/";

  return (
    <header className="border-b border-border/50 backdrop-blur sticky top-0 z-50 bg-background/80">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={logoHref} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">
            SV
          </div>
          <span className="font-semibold text-xl tracking-tight">SubVox</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-accent transition">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
