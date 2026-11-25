export default function BlogEn() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-foreground/60 mb-10">News, guides and SubVox updates.</p>
      <div className="space-y-6">
        <article className="bg-card border border-border rounded-2xl p-6">
          <div className="text-sm text-foreground/50">November 25, 2026</div>
          <h2 className="text-2xl font-semibold mt-1">SubVox v1.7.0.1 release</h2>
          <p className="mt-2 text-foreground/70">
            Current stable version of the voice translator for game chat. Two-way translation, subtitle overlay and VB-CABLE integration.
          </p>
        </article>
      </div>
    </div>
  );
}
