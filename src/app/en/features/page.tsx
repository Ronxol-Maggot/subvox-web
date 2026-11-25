export default function FeaturesEn() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">SubVox Features</h1>
      <p className="text-foreground/60 mb-12">Full control over translation and overlay.</p>

      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Language and Voice</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Choose the language of speech in the game (source language)</li>
            <li>Choose your language (the one you speak and read subtitles in)</li>
            <li>Enable/disable translating game speech to subtitles</li>
            <li>Enable/disable translating your voice + TTS into the game chat</li>
            <li>Download and select Piper TTS voices for the game language</li>
            <li>Adjust speech rate and volume</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Subtitles</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Full control over position, width and spacing</li>
            <li>Font, size, bold, number of lines</li>
            <li>Different colors for translation, original and your phrases</li>
            <li>Background and window transparency settings</li>
            <li>Mode indicator (translation / live voice) with its own position</li>
            <li>Drag and drop blocks with the mouse</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Sound and Microphone</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Select microphone and output device (or Auto)</li>
            <li>Install and check the VB-CABLE virtual microphone</li>
            <li>Hotkey to switch between translation ↔ live voice</li>
            <li>Hear your own voiceover in headphones</li>
            <li>Sound signal when switching modes</li>
            <li>Option to pause game speech translation in live voice mode</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Performance</h2>
          <ul className="list-disc list-inside space-y-1 text-foreground/80">
            <li>Recognition on CPU or NVIDIA GPU</li>
            <li>Quality/speed and thread count settings</li>
            <li>Sound sensitivity thresholds for game and microphone</li>
            <li>End-of-phrase pause</li>
            <li>Lag diagnostics: log, hotkey mark, session reports</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
