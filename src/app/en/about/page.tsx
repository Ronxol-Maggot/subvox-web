export default function AboutEn() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">About</h1>
      <div className="prose prose-invert max-w-none space-y-4 text-foreground/80">
        <p>
          <strong>SubVox v1.7.0.1</strong> — voice translator for game chat.
        </p>
        <p>
          © 2026 FanFaraon<br />
          by FanFaraon<br />
          engineered with Claude (Anthropic)
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-8">Open components used</h2>
        <ul className="list-disc list-inside">
          <li>Speech recognition: faster-whisper (Whisper models, OpenAI)</li>
          <li>Translation: Argos Translate</li>
          <li>TTS: Piper TTS</li>
          <li>Virtual microphone: VB-CABLE (VB-Audio Software)</li>
        </ul>
        <p className="text-sm text-foreground/50 mt-8">
          Game names and characters (including ARC Raiders) belong to their respective owners; the program is not affiliated with the game developers.
        </p>
        <p className="mt-6">
          Distributed for free. You can support development with a donation.
        </p>
      </div>
    </div>
  );
}
