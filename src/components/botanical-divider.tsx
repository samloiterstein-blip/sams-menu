export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`botanical-line my-10 md:my-14 opacity-60 ${className}`} aria-hidden />
  );
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-10 md:mb-14">
      <p className="label-caps text-gold mb-3">{subtitle ?? "Seasonal Menu"}</p>
      <h2 className="font-display text-3xl md:text-4xl font-medium text-forest tracking-wide">
        {title}
      </h2>
    </div>
  );
}
