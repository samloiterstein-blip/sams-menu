export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 md:px-8 text-center">
      <p className="label-caps text-gold mb-4">Not Found</p>
      <h1 className="font-display text-4xl text-forest mb-4">This page has moved on</h1>
      <p className="text-ink-muted italic">
        Like last season&apos;s menu — preserved elsewhere.
      </p>
      <a href="/" className="inline-block mt-8 label-caps text-forest hover:text-gold transition-colors">
        Return to current menu →
      </a>
    </div>
  );
}
