import type { VisualPreset } from "@/types/hair";

interface PresetPalette {
  bgFrom: string;
  bgTo: string;
  hairMain: string;
  hairAccent: string;
  gloss: string;
  caption: string;
}

const PRESET_PALETTES: Record<VisualPreset, PresetPalette> = {
  "sleek-bob": {
    bgFrom: "#EFECE6",
    bgTo: "#E2DDD3",
    hairMain: "#231F1E",
    hairAccent: "#4A413D",
    gloss: "#8C7B73",
    caption: "SLEEK BOB",
  },
  "layered-wave": {
    bgFrom: "#EFEAE3",
    bgTo: "#E3D9CD",
    hairMain: "#382923",
    hairAccent: "#6A4E42",
    gloss: "#B58D79",
    caption: "LAYERED WAVE",
  },
  "volume-magic": {
    bgFrom: "#EBF0EC",
    bgTo: "#D8E4DC",
    hairMain: "#242426",
    hairAccent: "#49514E",
    gloss: "#8AA398",
    caption: "VOLUME MAGIC",
  },
  "hush-cut": {
    bgFrom: "#F2EAE4",
    bgTo: "#E5D5CA",
    hairMain: "#2D2522",
    hairAccent: "#5F4940",
    gloss: "#C8957E",
    caption: "HUSH LAYER",
  },
  "recovery-silk": {
    bgFrom: "#ECEFF4",
    bgTo: "#DCE2EC",
    hairMain: "#3E342F",
    hairAccent: "#776359",
    gloss: "#C9B3A5",
    caption: "SILK RECOVERY",
  },
  "leaf-cut": {
    bgFrom: "#EAECE8",
    bgTo: "#D8DDD4",
    hairMain: "#222422",
    hairAccent: "#484F47",
    gloss: "#8E9B8C",
    caption: "LEAF TEXTURE",
  },
  "ash-gloss": {
    bgFrom: "#EAECEE",
    bgTo: "#D6DBE0",
    hairMain: "#4B4746",
    hairAccent: "#78726F",
    gloss: "#BDB5B0",
    caption: "COOL ASH",
  },
  "build-perm": {
    bgFrom: "#F4ECE6",
    bgTo: "#E8D8CC",
    hairMain: "#463128",
    hairAccent: "#7A5545",
    gloss: "#C99A82",
    caption: "BUILD PERM",
  },
};

function HairSilhouettePaths({
  preset,
  palette,
}: {
  preset: VisualPreset;
  palette: PresetPalette;
}) {
  switch (preset) {
    case "sleek-bob":
      return (
        <g>
          <path
            d="M110 38 C110 18, 170 18, 170 38 L178 134 C178 140, 172 142, 162 142 L118 142 C108 142, 102 140, 102 134 Z"
            fill={palette.hairMain}
          />
          <path
            d="M122 36 C120 74, 118 106, 116 140"
            stroke={palette.gloss}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M158 38 C160 76, 162 108, 164 140"
            stroke={palette.hairAccent}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    case "layered-wave":
    case "build-perm":
      return (
        <g>
          <path
            d="M112 34 C112 16, 168 16, 168 34 C178 60, 162 84, 174 112 C184 134, 166 154, 172 170 L108 170 C114 152, 96 134, 106 112 C118 84, 102 60, 112 34 Z"
            fill={palette.hairMain}
          />
          <path
            d="M120 44 C110 74, 128 96, 114 128 C106 144, 118 158, 114 168"
            stroke={palette.gloss}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
          <path
            d="M158 46 C168 74, 152 96, 166 128 C174 146, 160 158, 164 168"
            stroke={palette.hairAccent}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    case "hush-cut":
      return (
        <g>
          <path
            d="M112 34 C112 16, 168 16, 168 34 L182 158 L156 150 L140 166 L124 150 L98 158 Z"
            fill={palette.hairMain}
          />
          <path
            d="M116 58 C104 94, 100 124, 98 154"
            stroke={palette.gloss}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M164 58 C176 94, 180 124, 182 154"
            stroke={palette.hairAccent}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    case "leaf-cut":
      return (
        <g>
          <path
            d="M114 38 C114 20, 166 20, 166 38 C174 58, 174 90, 162 108 C154 96, 148 90, 140 90 C132 90, 126 96, 118 108 C106 90, 106 58, 114 38 Z"
            fill={palette.hairMain}
          />
          <path
            d="M122 44 C114 66, 114 84, 122 100"
            stroke={palette.gloss}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M158 44 C166 66, 166 84, 158 100"
            stroke={palette.hairAccent}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    case "volume-magic":
    case "recovery-silk":
    case "ash-gloss":
    default:
      return (
        <g>
          <path
            d="M110 34 C110 16, 170 16, 170 34 C178 72, 176 124, 168 164 C156 170, 124 170, 112 164 C104 124, 102 72, 110 34 Z"
            fill={palette.hairMain}
          />
          <path
            d="M124 44 C118 86, 118 128, 122 162"
            stroke={palette.gloss}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <path
            d="M142 36 C140 84, 140 128, 142 165"
            stroke={palette.hairAccent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M158 46 C164 88, 162 128, 158 162"
            stroke={palette.gloss}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </g>
      );
  }
}

export function WorkVisual({
  preset,
  imageUrl,
  alt,
  variant = "card",
}: {
  preset: VisualPreset;
  imageUrl?: string;
  alt: string;
  variant?: "card" | "hero";
}) {
  const palette = PRESET_PALETTES[preset];
  const aspectClass = variant === "hero" ? "aspect-[4/3]" : "aspect-[4/4.2]";

  if (imageUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#EFECE6] ${aspectClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt={alt} className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass}`}
      style={{
        background: `linear-gradient(155deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 280 220"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`halo-${preset}`} cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="84" r="82" fill={`url(#halo-${preset})`} />
        <ellipse
          cx="140"
          cy="188"
          rx="58"
          ry="24"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />
        <path
          d="M92 212 C96 168, 118 152, 140 152 C162 152, 184 168, 188 212 Z"
          fill="#FFFFFF"
          fillOpacity="0.58"
        />
        <circle cx="140" cy="76" r="24" fill="#F5E4D7" />
        <HairSilhouettePaths preset={preset} palette={palette} />
      </svg>
      <span className="pointer-events-none absolute right-2.5 bottom-2 text-[9px] font-semibold tracking-[0.14em] text-[#63605A]/65">
        {palette.caption}
      </span>
    </div>
  );
}
