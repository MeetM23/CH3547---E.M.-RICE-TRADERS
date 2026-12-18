import Image from "next/image";
import emblemImg from "@/../public/brand/emblem.webp";
import emblemIvoryImg from "@/../public/brand/emblem-ivory.webp";

/*
 * Primary emblem: two paddy sheaves tied at the base, framing a field at sunrise.
 * The artwork is a transparent raster (public/brand/emblem*.webp); the EM monogram is
 * live Cormorant type set inside the seal, sized in container units so it scales with
 * the emblem. Below ~96px the monogram is unreadable, so small uses (header) omit it.
 */
export function Emblem({
  tone = "ink",
  monogram = true,
  className = "",
  priority,
  sizes = "200px",
}: {
  /** "ink" for ivory backgrounds, "ivory" for deep-green backgrounds */
  tone?: "ink" | "ivory";
  monogram?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <span className={`@container inline-block aspect-[1001/948] ${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} ${className}`}>
      <Image
        src={tone === "ivory" ? emblemIvoryImg : emblemImg}
        alt="EM Rice Traders seal"
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain"
      />
      {monogram && (
        <span
          aria-hidden
          className={`absolute top-[75%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[12.5cqw] leading-none font-semibold tracking-[-0.02em] ${
            tone === "ivory" ? "text-rice-100" : "text-paddy-800"
          }`}
        >
          EM
        </span>
      )}
    </span>
  );
}

/*
 * Compact seal for very small sizes (favicon, app icon, stamps): a ring of rice grains
 * around the EM monogram. The full emblem is too detailed below ~40px.
 */

const tones = {
  green: { bg: "#1f3d2b", grain: "#d3a24e", letter: "#f6f1e6" },
  ivory: { bg: "#f6f1e6", grain: "#b8862b", letter: "#1f3d2b" },
  gold: { bg: "#d3a24e", grain: "#1f3d2b", letter: "#1f3d2b" },
  mono: { bg: "transparent", grain: "#1f3d2b", letter: "#1f3d2b" },
} as const;

export type MarkTone = keyof typeof tones;

export function LogoMark({
  tone = "green",
  className,
  title = "EM Rice Traders",
}: {
  tone?: MarkTone;
  className?: string;
  title?: string;
}) {
  const t = tones[tone];
  const isMono = tone === "mono";

  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      {/* Outer seal disc */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={t.bg}
        stroke={isMono ? t.grain : "none"}
        strokeWidth={isMono ? "2.4" : undefined}
      />

      {/* Inner hairline rules */}
      <circle cx="60" cy="60" r="49" fill="none" stroke={t.grain} strokeWidth="1.15" strokeOpacity="0.85" />
      <circle cx="60" cy="60" r="45.5" fill="none" stroke={t.grain} strokeWidth="0.55" strokeOpacity="0.45" />

      {/* Top grain diamond pip */}
      <path d="M60 16.5 L62.6 20.5 L60 24.5 L57.4 20.5 Z" fill={t.grain} />

      {/* Minimal symmetric rice panicle arc at base */}
      <g fill={t.grain}>
        {/* Left grains */}
        <ellipse cx="47" cy="94" rx="3.4" ry="1.5" transform="rotate(24 47 94)" />
        <ellipse cx="39.5" cy="89" rx="3.2" ry="1.45" transform="rotate(38 39.5 89)" />
        <ellipse cx="33.5" cy="82.5" rx="2.9" ry="1.35" transform="rotate(52 33.5 82.5)" />
        {/* Right grains */}
        <ellipse cx="73" cy="94" rx="3.4" ry="1.5" transform="rotate(-24 73 94)" />
        <ellipse cx="80.5" cy="89" rx="3.2" ry="1.45" transform="rotate(-38 80.5 89)" />
        <ellipse cx="86.5" cy="82.5" rx="2.9" ry="1.35" transform="rotate(-52 86.5 82.5)" />
        {/* Center knot */}
        <circle cx="60" cy="96.5" r="1.8" />
      </g>

      {/* Custom architectural serif EM monogram */}
      <g fill={t.letter}>
        {/* E */}
        <path d="M31 43.5 H53.5 V48.2 L51.5 48.2 C50.6 46.2 49.3 45.4 46.8 45.4 H38.8 V57.8 H45.8 C47.7 57.8 48.6 57.1 49.1 55.4 H50.7 V62.6 H49.1 C48.6 60.9 47.7 60.2 45.8 60.2 H38.8 V74.4 H47.4 C50 74.4 51.5 73.4 52.5 71.1 H54.4 L53.8 76.5 H31 V74.8 C33.5 74.6 34.3 73.8 34.3 71.4 V48.6 C34.3 46.2 33.5 45.4 31 45.2 Z" />
        {/* M */}
        <path d="M57.5 43.5 H64.2 L72.6 67.6 L80.9 43.5 H87.6 V45.2 C85.2 45.4 84.4 46.2 84.4 48.6 V71.4 C84.4 73.8 85.2 74.6 87.6 74.8 V76.5 H76.8 V74.8 C79.2 74.6 80 73.8 80 71.4 V50.3 L71.7 74.4 H70.2 L61.9 50.3 V71.4 C61.9 73.8 62.7 74.6 65.1 74.8 V76.5 H57.5 V74.8 C59.6 74.6 60.2 73.8 60.2 71.4 V48.6 C60.2 46.2 59.5 45.4 57.5 45.2 Z" />
      </g>
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className = "",
  emblemClassName = "h-[54px]",
}: {
  /** "dark" = dark text for light backgrounds; "light" = light text for dark backgrounds */
  variant?: "dark" | "light";
  className?: string;
  emblemClassName?: string;
}) {
  const light = variant === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Emblem tone={light ? "ivory" : "ink"} monogram={false} priority={!light} sizes="96px" className={`shrink-0 ${emblemClassName}`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.52rem] font-semibold tracking-[-0.015em] ${
            light ? "text-rice-100" : "text-paddy-800"
          }`}
        >
          EM Rice Traders
        </span>
        <span
          className={`mt-1 text-[0.58rem] font-semibold tracking-[0.28em] uppercase ${
            light ? "text-husk-400" : "text-husk-700"
          }`}
        >
          Rice trading &amp; supply
        </span>
      </span>
    </span>
  );
}
