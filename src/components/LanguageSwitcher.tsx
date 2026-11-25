"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const isEn = pathname.startsWith("/en");

  const ruHref = isEn ? pathname.replace(/^\/en/, "") || "/" : pathname;
  const enHref = isEn ? pathname : `/en${pathname === "/" ? "" : pathname}`;

  return (
    <div className="flex items-center gap-1 text-sm border border-border rounded-full px-1 py-0.5">
      <Link
        href={ruHref}
        className={`px-3 py-1 rounded-full transition ${!isEn ? "bg-accent text-white" : "hover:bg-card"}`}
      >
        RU
      </Link>
      <Link
        href={enHref}
        className={`px-3 py-1 rounded-full transition ${isEn ? "bg-accent text-white" : "hover:bg-card"}`}
      >
        EN
      </Link>
    </div>
  );
}
