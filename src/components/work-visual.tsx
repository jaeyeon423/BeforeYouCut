import type { VisualPreset } from "@/types/hair";

const FALLBACK_BG: Record<VisualPreset, string> = {
  "sleek-bob": "#EFECE6",
  "layered-wave": "#EFEAE3",
  "volume-magic": "#EBF0EC",
  "hush-cut": "#F2EAE4",
  "recovery-silk": "#ECEFF4",
  "leaf-cut": "#EAECE8",
  "ash-gloss": "#EAECEE",
  "build-perm": "#F4ECE6",
};

export function WorkVisual({
  preset = "sleek-bob",
  imageUrl,
  alt,
  variant = "card",
}: {
  preset?: VisualPreset;
  imageUrl?: string;
  alt: string;
  variant?: "story" | "card" | "hero";
}) {
  const aspectClass =
    variant === "story"
      ? "aspect-[16/11]"
      : variant === "hero"
        ? "aspect-[4/3]"
        : "aspect-[4/4.2]";

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass}`}
      style={{ backgroundColor: FALLBACK_BG[preset] }}
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />
      ) : null}
    </div>
  );
}
