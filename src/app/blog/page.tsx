export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Блог</h1>
      <p className="text-foreground/60 mb-10">Новости, гайды и обновления SubVox.</p>
      <div className="space-y-6">
        <article className="bg-card border border-border rounded-2xl p-6">
          <div className="text-sm text-foreground/50">25 ноября 2026</div>
          <h2 className="text-2xl font-semibold mt-1">Запуск SubVox v1.0.0</h2>
          <p className="mt-2 text-foreground/70">
            Первая публичная версия голосового переводчика для игрового чата. Поддержка двух направлений перевода, оверлей субтитров и интеграция с VB-CABLE.
          </p>
        </article>
        <article className="bg-card border border-border rounded-2xl p-6 opacity-60">
          <div className="text-sm text-foreground/50">Скоро</div>
          <h2 className="text-2xl font-semibold mt-1">Гайд по настройке VB-CABLE</h2>
          <p className="mt-2 text-foreground/70">Подробная инструкция по установке виртуального микрофона и настройке в популярных играх.</p>
        </article>
      </div>
    </div>
  );
}
