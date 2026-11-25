export default function Updates() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Обновления</h1>
      <div className="space-y-8">
        <div className="border-l-2 border-accent pl-6">
          <div className="text-sm text-accent">v1.7.0.1 · ноябрь 2026</div>
          <h2 className="text-xl font-semibold mt-1">Текущая версия</h2>
          <ul className="mt-3 list-disc list-inside text-foreground/80 space-y-1">
            <li>Стабильная работа двух направлений перевода</li>
            <li>Улучшенная настройка субтитров и индикатора режима</li>
            <li>Оптимизация распознавания на CPU и NVIDIA</li>
            <li>Удобная установка VB-CABLE</li>
          </ul>
        </div>
        <div className="border-l-2 border-border pl-6 opacity-70">
          <div className="text-sm text-foreground/50">v1.0.0</div>
          <h2 className="text-xl font-semibold mt-1">Первый релиз</h2>
          <ul className="mt-3 list-disc list-inside text-foreground/80 space-y-1">
            <li>Базовый функционал перевода и оверлея</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
