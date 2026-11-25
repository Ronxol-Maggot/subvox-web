"use client";

import { useState } from "react";

const screenshots = [
  { src: "/screenshots/Screenshot_2.jpg", alt: "Язык и голос", caption: "Язык и голос" },
  { src: "/screenshots/Screenshot_1.jpg", alt: "Субтитры", caption: "Настройка субтитров" },
  { src: "/screenshots/Screenshot_3.jpg", alt: "Звук и микрофон", caption: "Звук и микрофон" },
  { src: "/screenshots/Screenshot_4.jpg", alt: "Производительность", caption: "Производительность" },
];

export default function ScreenshotGallery() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        {screenshots.map((s) => (
          <button
            key={s.src}
            onClick={() => setOpen(s.src)}
            className="bg-card border border-border rounded-2xl overflow-hidden text-left hover:border-accent/50 transition group"
          >
            <img src={s.src} alt={s.alt} className="w-full group-hover:scale-[1.02] transition" />
            <div className="p-4 text-sm">{s.caption}</div>
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-3xl hover:text-accent"
            onClick={() => setOpen(null)}
          >
            ×
          </button>
          <img
            src={open}
            alt="Full size"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
