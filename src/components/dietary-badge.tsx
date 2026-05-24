import type { DietaryTag } from "@/lib/types";
import { DIETARY_LABELS } from "@/lib/types";

export function DietaryBadge({ tag }: { tag: DietaryTag }) {
  return (
    <span className="inline-block label-caps text-[0.625rem] text-sage border border-sage/30 px-2 py-0.5">
      {DIETARY_LABELS[tag]}
    </span>
  );
}

export function DietaryBadges({ tags }: { tags: DietaryTag[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5 mt-3">
      {tags.map((tag) => (
        <DietaryBadge key={tag} tag={tag} />
      ))}
    </div>
  );
}
