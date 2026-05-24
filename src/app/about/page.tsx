import { BotanicalDivider } from "@/components/botanical-divider";
import { readMenuData } from "@/lib/data";

export const metadata = {
  title: "About",
};

export default async function AboutPage() {
  const data = await readMenuData();
  const { about } = data;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-24">
      <div className="text-center mb-14">
        <p className="label-caps text-gold mb-3">Our Story</p>
        <h1 className="font-display text-4xl md:text-5xl font-medium text-forest tracking-wide">
          {about.headline}
        </h1>
      </div>

      <BotanicalDivider />

      <div className="space-y-6 text-[1.0625rem] leading-[1.85] text-ink-muted">
        {about.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <BotanicalDivider />

      <div className="text-center">
        <p className="label-caps text-gold mb-6">Philosophy</p>
        <ul className="space-y-4">
          {about.philosophy.map((item, i) => (
            <li
              key={i}
              className="font-display text-xl md:text-2xl text-forest/90 italic"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <BotanicalDivider />

      <p className="text-center text-sm text-ink-muted/60 italic">
        Dinner service only. Reservations recommended.
      </p>
    </div>
  );
}
