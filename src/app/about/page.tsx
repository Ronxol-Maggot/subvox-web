export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">О программе</h1>
      <div className="prose prose-invert max-w-none space-y-4 text-foreground/80">
        <p>
          <strong>SubVox v1.7.0.1</strong> — голосовой переводчик для игрового чата.
        </p>
        <p>
          © 2026 FanFaraon<br />
          by FanFaraon<br />
          engineered with Claude (Anthropic)
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-8">Используемые открытые компоненты</h2>
        <ul className="list-disc list-inside">
          <li>Распознавание речи: faster-whisper (модели Whisper, OpenAI)</li>
          <li>Перевод: Argos Translate</li>
          <li>Озвучка: Piper TTS</li>
          <li>Виртуальный микрофон: VB-CABLE (VB-Audio Software)</li>
        </ul>
        <p className="text-sm text-foreground/50 mt-8">
          Названия и персонажи игр (в т.ч. ARC Raiders) принадлежат их правообладателям; программа не связана с разработчиками игр.
        </p>
        <p className="mt-6">
          Распространяется бесплатно. Поддержать разработку можно донатом.
        </p>
      </div>
    </div>
  );
}
