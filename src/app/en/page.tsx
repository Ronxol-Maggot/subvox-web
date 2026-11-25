import Link from "next/link";

export default function HomeEn() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-orange-900/10" />
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            v1.7.0.1 · Free
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Speak your language.<br />
            <span className="gradient-text">The game understands.</span>
          </h1>
          <p className="mt-6 text-xl text-foreground/70 max-w-2xl">
            SubVox is a real-time voice translator for game chat. 
            Speak Russian — teammates hear English. Hear English — read Russian subtitles.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              id="download"
              href="https://github.com/Ronxol-Maggot/subvox-web/releases/download/1.17.0.1/SubVox-Setup-1.7.0.1.exe"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-medium text-lg transition"
            >
              Download SubVox
            </a>
            <Link
              href="/en#how"
              className="px-8 py-4 rounded-full border border-border hover:bg-card transition"
            >
              How it works
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
          <p className="text-foreground/60 mb-12 max-w-2xl">
            Two independent translation directions. The overlay is a transparent window on top of the game (borderless window mode).
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="text-sm text-accent font-medium mb-2">INCOMING SPEECH</div>
              <h3 className="text-2xl font-semibold mb-3">Game → Subtitles</h3>
              <p className="text-foreground/70">
                Captures game audio (WASAPI loopback), splits into phrases by pauses (VAD), recognizes speech (Whisper / faster-whisper), translates and shows subtitles in your language over the game.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="text-sm text-accent-2 font-medium mb-2">OUTGOING SPEECH</div>
              <h3 className="text-2xl font-semibold mb-3">Your voice → Into the game</h3>
              <p className="text-foreground/70">
                Takes audio from your microphone, recognizes it, translates and voices it with TTS (Piper). The sound goes to a virtual microphone (VB-Cable) that you select in the game settings as the input device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features preview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Languages & Voices", desc: "Choose the game language and your language. Download and select Piper TTS voices." },
              { title: "Flexible Subtitles", desc: "Position, font, colors for translation/original/your phrases, transparency, mode indicator." },
              { title: "Virtual Microphone", desc: "Automatic VB-CABLE installation. The game hears the voiced translation." },
              { title: "Hotkeys", desc: "Instant switch between translation ↔ live voice (default Ctrl+Alt+V)." },
              { title: "Performance", desc: "Recognition on CPU or NVIDIA GPU. Sensitivity and pause settings." },
              { title: "Diagnostics", desc: "Performance log and lag reports for fine-tuning." },
            ].map((f) => (
              <div key={f.title} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-foreground/60 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/en/features" className="text-accent hover:underline">All features →</Link>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Interface</h2>
          <p className="text-foreground/60 mb-10">Dark theme with neon accents. Everything is customizable.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_2.jpg" alt="Language and Voice" className="w-full" />
              <div className="p-4 text-sm">Language and Voice</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_1.jpg" alt="Subtitles" className="w-full" />
              <div className="p-4 text-sm">Subtitles settings</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_3.jpg" alt="Sound and Microphone" className="w-full" />
              <div className="p-4 text-sm">Sound and Microphone</div>
            </div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img src="/screenshots/Screenshot_4.jpg" alt="Performance" className="w-full" />
              <div className="p-4 text-sm">Performance</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech */}
      <section className="py-16 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-foreground/50 mb-4">Built with open components</p>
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
