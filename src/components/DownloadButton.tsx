"use client";

import { useEffect, useState } from "react";

export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const [href, setHref] = useState("https://github.com/Ronxol-Maggot/subvox-web/releases/latest");

  useEffect(() => {
    fetch("https://api.github.com/repos/Ronxol-Maggot/subvox-web/releases/latest")
      .then((res) => res.json())
      .then((data) => {
        const exe = data.assets?.find((a: { name: string; browser_download_url: string }) =>
          a.name.toLowerCase().endsWith(".exe")
        );
        if (exe?.browser_download_url) {
          setHref(exe.browser_download_url);
        }
      })
      .catch(() => {
        // fallback to releases page
      });
  }, []);

  return (
    <a id="download" href={href} className={className}>
      {children}
    </a>
  );
}
