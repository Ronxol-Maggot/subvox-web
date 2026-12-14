"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Footer() {
  const pathname = usePathname();
  const isEn = pathname.startsWith("/en");
  const [version, setVersion] = useState("...");

  useEffect(() => {
    fetch("https://api.github.com/repos/Ronxol-Maggot/subvox-web/releases/latest")
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data) => {
        const tag = (data.tag_name || "").replace(/^v/i, "");
        setVersion(tag || "latest");
      })
      .catch(() => setVersion("latest"));
  }, []);

  return (
    <footer className="border-t border-border/50 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-foreground/60">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="font-semibold text-foreground">SubVox</div>
            <p className="mt-1">
              {isEn ? "Voice translator for game chat" : "Голосовой переводчик для игрового чата"}
            </p>
            <p className="mt-2 text-xs">© 2026 FanFaraon · by FanFaraon · v{version}</p>
          </div>
          <div className="flex gap-8">
            <div>
              <div className="font-medium text-foreground mb-2">{isEn ? "Site" : "Сайт"}</div>
              <div className="flex flex-col gap-1">
                <Link href={isEn ? "/en/features" : "/features"}>{isEn ? "Features" : "Возможности"}</Link>
                <Link href={isEn ? "/en/blog" : "/blog"}>{isEn ? "Blog" : "Блог"}</Link>
                <Link href={isEn ? "/en/updates" : "/updates"}>{isEn ? "Updates" : "Обновления"}</Link>
                <Link href={isEn ? "/en/about" : "/about"}>{isEn ? "About" : "О программе"}</Link>
              </div>
            </div>
            <div>
              <div className="font-medium text-foreground mb-2">{isEn ? "Support" : "Поддержка"}</div>
              <div className="flex flex-col gap-1">
                <a href="https://discord.gg/Ju3Drjm4C" className="hover:text-accent" target="_blank" rel="noopener">Discord</a>
                <a href="https://t.me/+2xl3k61jBdszYjEy" className="hover:text-accent" target="_blank" rel="noopener">Telegram</a>
                <a href="#" className="hover:text-accent">{isEn ? "Donate" : "Донат"}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
