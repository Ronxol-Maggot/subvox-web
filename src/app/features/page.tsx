export default function Features() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Возможности SubVox</h1>
      <p className="text-foreground/60 mb-12">Полный контроль над переводом и оверлеем.</p>

      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Язык и голос</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Выбор языка речи в игре (с которого переводим)</li>
            <li>Выбор своего языка (на котором говорим и читаем субтитры)</li>
            <li>Включение/выключение перевода речи из игры в субтитры</li>
            <li>Включение/выключение перевода своего голоса + озвучки в игровой чат</li>
            <li>Скачивание и выбор голосов Piper TTS под язык игры</li>
            <li>Настройка скорости и громкости озвучки</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Субтитры</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Полная настройка позиции, ширины и отступов</li>
            <li>Выбор шрифта, размера, жирности, количества строк</li>
            <li>Разные цвета для перевода, оригинала и своих фраз</li>
            <li>Настройка подложек и прозрачности окна</li>
            <li>Индикатор режима (перевод / живой голос) с отдельной позицией</li>
            <li>Перетаскивание блоков мышью</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Звук и микрофон</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Выбор микрофона и устройства вывода (или Авто)</li>
            <li>Установка и проверка виртуального микрофона VB-CABLE</li>
            <li>Горячая клавиша переключения режима перевод ↔ живой голос</li>
            <li>Слышать свою озвучку в наушниках</li>
            <li>Звуковой сигнал при переключении режима</li>
            <li>Опция приостанавливать перевод речи из игры в режиме живого голоса</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Производительность</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Распознавание на CPU или видеокарте NVIDIA</li>
            <li>Настройка качества/скорости и количества потоков</li>
            <li>Пороги чувствительности к звуку игры и микрофона</li>
            <li>Пауза конца фразы</li>
            <li>Диагностика тормозов: журнал, горячая клавиша метки, отчёты</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
