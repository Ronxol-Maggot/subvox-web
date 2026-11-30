"use client";

import { useEffect, useState } from "react";

export default function VersionBadge({ lang = "ru" }: { lang?: "ru" | "en" }) {
  const [version, setVersion] = useState("...");

  useEffect(() => {
    fetch("https://api.github.com/repos/Ronxol-Maggot/subvox-web/releases/latest")
      .then((res) => {
        if (!res.ok) throw new Error("not public");
        return res.json();
      })
      .then((data) => {
        const tag = data.tag_name || data.name || "";
        // убираем возможный префикс v
        const clean = tag.replace(/^v/i, "");
        setVersion(clean || "latest");
      })
      .catch(() => {
        setVersion("latest");
      });
  }, []);

  const text = lang === "en" ? `v${version} · Free` : `v${version} · Бесплатно`;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs mb-6">
      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      {text}
    </div>
  );
}
