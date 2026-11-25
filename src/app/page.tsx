import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-orange-900/10" />
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            v1.7.0.1 · Бесплатно
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Говори на своём.<br />
            <span className="gradient-text">Игра понимает.</span>
          </h1>
          <p className="mt-6 text-xl text-foreground/70 max-w-2xl">
            SubVox — real-time голосовой переводчик для игрового чата. 
            Говоришь по-русски — тиммейты слышат английский. Слышишь английский — читаешь русские субтитры.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              id="download"
              href="https://github.com/Ronxol-Maggot/subvox-web/releases/download/1.17.0.1/SubVox-Setup-1.7.0.1.exe"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-medium text-lg transition"
            >
              Скачать SubVox
            </a>
            <Link
              href="/#how"
              className="px-8 py-4 rounded-full border border-border hover:bg-card transition"
            >
              Как это работает
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Как это работает</h2>
          <p className="text-foreground/60 mb-12 max-w-2xl">
            Два независимых направления перевода. Оверлей — прозрачное окно поверх игры (режим «окно без рамки»).
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="text-sm text-accent font-medium mb-2">ВХОДЯЩАЯ РЕЧЬ</div>
              <h3 className="text-2xl font-semibold mb-3">Игра → Субтитры</h3>
              <p className="text-foreground/70">
                Перехватывает звук игры (WASAPI loopback), нарезает на фразы по паузам (VAD), распознаёт речь (Whisper / faster-whisper), переводит и показывает субтитры на твоём языке поверх игры.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="text-sm text-accent-2 font-medium mb-2">ИСХОДЯЩАЯ РЕЧЬ</div>
              <h3 className="text-2xl font-semibold mb-3">Твой голос → В игру</h3>
              <p className="text-foreground/70">
                Берёт звук с микрофона, распознаёт, переводит и озвучивает голосом (Piper TTS). Звук идёт в виртуальный микрофон (VB-Cable), который выбирается в настройках игры как устройство ввода.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features preview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Возможности</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Языки и голоса", desc: "Выбор языка речи в игре и своего языка. Скачивание и выбор голосов Piper TTS." },
              { title: "Гибкие субтитры", desc: "Позиция, шрифт, цвета перевода/оригинала/своих фраз, прозрачность, индикатор режима." },
              { title: "Виртуальный микрофон", desc: "Автоматическая установка VB-CABLE. Игра слышит озвученный перевод." },
              { title: "Горячие клавиши", desc: "Мгновенное переключение перевод ↔ живой голос (по умолчанию Ctrl+Alt+V)." },
              { title: "Производительность", desc: "Распознавание на CPU или NVIDIA GPU. Настройка чувствительности и пауз." },
              { title: "Диагностика", desc: "Журнал производительности и отчёты по тормозам для тонкой настройки." },
            ].map((f) => (
              <div key={f.title} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-foreground/60 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/features" className="text-accent hover:underline">Все возможности →</Link>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Интерфейс</h2>
          <p className="text-foreground/60 mb-10">Тёмная тема с неоновыми акцентами. Всё настраивается.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_2.jpg" alt="Язык и голос" className="w-full" />
              <div className="p-4 text-sm">Язык и голос</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_1.jpg" alt="Субтитры" className="w-full" />
              <div className="p-4 text-sm">Настройка субтитров</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_3.jpg" alt="Звук и микрофон" className="w-full" />
              <div className="p-4 text-sm">Звук и микрофон</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_4.jpg" alt="Производительность" className="w-full" />
              <div className="p-4 text-sm">Производительность</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-foreground/50 mb-4">Построено на открытых компонентах</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground/70">
            <span>faster-whisper</span>
            <span>·</span>
            <span>Argos Translate</span>
            <span>·</span>
            <span>Piper TTS</span>
            <span>·</span>
            <span>VB-CABLE</span>
            <span>·</span>
            <span>Python</span>
          </div>
        </div>
      </section>
    </div>
  );
}
