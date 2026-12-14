"use client";

import { useEffect, useState } from "react";

export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const [href, setHref] = useState<string>("#");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/repos/Ronxol-Maggot/subvox-web/releases/latest")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch release");
        return res.json();
      })
      .then((data) => {
        const exe = data.assets?.find((a: { name: string; browser_download_url: string }) =>
          a.name.toLowerCase().endsWith(".exe")
        );
        if (exe?.browser_download_url) {
          setHref(exe.browser_download_url);
        } else {
          setHref("https://github.com/Ronxol-Maggot/subvox-web/releases/latest");
        }
      })
      .catch(() => {
        setHref("https://github.com/Ronxol-Maggot/subvox-web/releases/latest");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <a
      id="download"
      href={href}
      className={className}
      download
      aria-disabled={loading}
    >
      {loading ? (typeof children === "string" ? "Загрузка..." : children) : children}
    </a>
  );
}
