import type { Metadata } from "next";
import { Emblem, Logo, LogoMark } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "Brand Guide",
  robots: { index: false, follow: false },
};

const palette = [
  {
    group: "Rice · 60%",
    role: "Backgrounds and large surfaces. Warm ivory tinted toward the gold so the whole palette feels like one harvest.",
    swatches: [
      ["Rice 50", "#FCFAF5", "light"],
      ["Rice 100", "#F6F1E6", "light"],
      ["Rice 200", "#EDE4D1", "light"],
    ],
  },
  {
    group: "Paddy · 30%",
    role: "The primary brand colour: a deep, desaturated field green for headings, buttons and dark sections. It signals stability and freshness.",
    swatches: [
      ["Paddy 950", "#0F2116", "dark"],
      ["Paddy 800", "#1F3D2B", "dark"],
      ["Paddy 600", "#3B674B", "dark"],
    ],
  },
  {
    group: "Husk · 10%",
    role: "The accent: harvest gold, warm against the cool green. Use it for the seal, highlights and calls to action on dark backgrounds. On ivory, use Husk 700 for text.",
    swatches: [
      ["Husk 400", "#DDB163", "light"],
      ["Husk 500", "#D3A24E", "light"],
      ["Husk 700", "#8A6316", "dark"],
    ],
  },
  {
    group: "Clay · under 2%",
    role: "Jute-sack terracotta, roughly split-complementary to the green. Only for tiny details such as the Aromatic stamp or alerts.",
    swatches: [["Clay 500", "#A8532F", "dark"]],
  },
];

const exportedFiles = [
  { file: "em-mark.svg", label: "Seal (Paddy green)", bg: "bg-rice-50 ring-1 ring-line" },
  { file: "em-mark-ivory.svg", label: "Seal (Rice ivory)", bg: "bg-paddy-800" },
  { file: "em-mark-gold.svg", label: "Seal (Husk gold)", bg: "bg-rice-200" },
  { file: "em-mark-mono.svg", label: "Seal (1-colour stamp)", bg: "bg-rice-50 ring-1 ring-line" },
  { file: "em-logo.svg", label: "Horizontal lockup (Dark)", bg: "bg-rice-50 ring-1 ring-line" },
  { file: "em-logo-light.svg", label: "Horizontal lockup (Light)", bg: "bg-paddy-800" },
  { file: "em-logo-mono.svg", label: "Horizontal lockup (1-colour)", bg: "bg-rice-50 ring-1 ring-line" },
  { file: "em-logo-stacked.svg", label: "Stacked lockup (Dark)", bg: "bg-rice-50 ring-1 ring-line" },
  { file: "em-logo-stacked-light.svg", label: "Stacked lockup (Light)", bg: "bg-paddy-800" },
  { file: "em-logo-stacked-mono.svg", label: "Stacked lockup (1-colour)", bg: "bg-rice-50 ring-1 ring-line" },
];

export default function BrandPage() {
  return (
    <div className="container-page py-16 sm:py-24">
      <p className="eyebrow text-husk-700">Brand guide</p>
      <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.5rem)] leading-none text-paddy-900">EM Rice Traders identity</h1>
      <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted">
        The primary mark is the paddy emblem: two sheaves of ripe paddy, bowed and tied together, framing a field at
        sunrise with the EM monogram at its heart. A compact grain-ring seal stands in wherever the emblem would be too
        small to read, such as favicons and sack stamps. Outlined vector SVGs and 8× PNGs are in <code className="text-paddy-800">/public/brand</code>, with
        app icons and social share artwork in <code className="text-paddy-800">src/app</code>.
      </p>

      <h2 className="mt-20 text-3xl text-paddy-900">Primary emblem</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="grid min-h-80 place-items-center rounded-[20px] bg-rice-100 p-10 ring-1 ring-line">
          <Emblem sizes="320px" className="w-64 sm:w-72" />
        </div>
        <div className="paper-dark grid min-h-80 place-items-center rounded-[20px] p-10">
          <Emblem tone="ivory" sizes="320px" className="w-64 sm:w-72" />
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm text-muted">
        Use the ink version on Rice ivory and the ivory version on Paddy green. The artwork files have transparent
        backgrounds (<a className="underline" href="/brand/emblem.png" download>emblem.png</a>,{" "}
        <a className="underline" href="/brand/emblem-ivory.png" download>emblem-ivory.png</a>); on the site the EM
        monogram is set live in Cormorant Garamond. Show the monogram from about 96px wide; below that, use the emblem
        without it beside the wordmark, as in the header. Below 40px, use the compact seal.
      </p>

      <h2 className="mt-20 text-3xl text-paddy-900">Lockup &amp; compact seal</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="grid min-h-64 place-items-center rounded-[20px] bg-rice-50 p-10 ring-1 ring-line">
          <Logo className="scale-[1.45] sm:scale-[1.6]" />
        </div>
        <div className="paper-dark grid min-h-64 place-items-center rounded-[20px] p-10">
          <Logo variant="light" className="scale-[1.45] sm:scale-[1.6]" />
        </div>
        <div className="grid grid-cols-3 gap-5 md:col-span-2">
          <div className="grid aspect-square place-items-center rounded-[20px] bg-rice-50 ring-1 ring-line">
            <LogoMark className="w-1/2" />
          </div>
          <div className="grid aspect-square place-items-center rounded-[20px] bg-paddy-800">
            <LogoMark tone="ivory" className="w-1/2" />
          </div>
          <div className="grid aspect-square place-items-center rounded-[20px] bg-rice-200">
            <LogoMark tone="gold" className="w-1/2" />
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        Keep clear space around the seal equal to the height of the &ldquo;E&rdquo;. Do not recolour the seal outside
        these versions, and do not place it on busy photography without a solid backing.
      </p>

      <h2 className="mt-20 text-3xl text-paddy-900">Exported brand assets (outlined paths)</h2>
      <p className="mt-3 max-w-2xl text-muted">
        Every SVG uses outlined Cormorant Garamond and DM Sans paths with zero font dependencies, exported alongside 8×
        PNGs and a one-colour paddy-green version for jute-sack stamping and print.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {exportedFiles.map((item) => (
          <div key={item.file} className="flex flex-col overflow-hidden rounded-[20px] bg-rice-50 ring-1 ring-line">
            <div className={`grid h-44 place-items-center p-6 ${item.bg}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brand/${item.file}`} alt={item.label} className="max-h-32 w-auto" />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-line px-5 py-3.5 text-xs">
              <span className="font-semibold text-paddy-900">{item.label}</span>
              <span className="flex items-center gap-2 font-mono text-muted">
                <a href={`/brand/${item.file}`} download className="underline hover:text-paddy-800">
                  SVG
                </a>
                <span>·</span>
                <a
                  href={`/brand/${item.file.replace(".svg", ".png")}`}
                  download
                  className="underline hover:text-paddy-800"
                >
                  PNG
                </a>
              </span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-20 text-3xl text-paddy-900">App icons &amp; social share image</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-[20px] bg-rice-50 p-6 ring-1 ring-line">
          <div className="flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/em-mark.svg" alt="App icon preview" className="h-16 w-16 rounded-2xl" />
            <div>
              <p className="font-semibold text-paddy-900">App &amp; favicon</p>
              <p className="mt-1 text-xs text-muted">
                <code>icon.svg</code>, <code>apple-icon.png</code> (180×180), <code>favicon.ico</code> (16/32/48)
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-[20px] bg-rice-50 p-6 ring-1 ring-line md:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-paddy-900">Open Graph social image</p>
              <p className="mt-1 text-xs text-muted">
                <code>src/app/opengraph-image.png</code> (1200×630) — hero painting + ivory band + outlined lockup
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/opengraph-image.png"
              alt="Open Graph preview"
              className="h-24 w-auto rounded-xl ring-1 ring-line"
            />
          </div>
        </div>
      </div>

      <h2 className="mt-20 text-3xl text-paddy-900">Colour</h2>
      <p className="mt-3 max-w-2xl text-muted">
        The palette is taken from the crop itself (green paddy, golden husk, ivory grain) and used in a 60/30/10
        proportion so the gold always reads as an accent.
      </p>
      <div className="mt-10 space-y-12">
        {palette.map((p) => (
          <div key={p.group} className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl text-paddy-900">{p.group}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{p.role}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 lg:col-span-8">
              {p.swatches.map(([name, hex, text]) => (
                <div
                  key={name}
                  className={`flex h-36 flex-col justify-end rounded-2xl p-4 ring-1 ring-line ${text === "dark" ? "text-rice-50" : "text-paddy-900"}`}
                  style={{ background: hex }}
                >
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="font-mono text-xs opacity-75">{hex}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-20 text-3xl text-paddy-900">Typography</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-[20px] bg-rice-50 p-8 ring-1 ring-line">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">Display · Cormorant Garamond</p>
          <p className="mt-6 font-display text-6xl text-paddy-900">
            Aa <em className="text-husk-700">Rice</em>
          </p>
          <p className="mt-4 text-sm text-muted">
            A classic, high-craft editorial serif for headings and the wordmark. Italic for a single emphasised word.
          </p>
        </div>
        <div className="rounded-[20px] bg-rice-50 p-8 ring-1 ring-line">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">Text · DM Sans</p>
          <p className="mt-6 text-6xl font-semibold tracking-tight text-paddy-900">Aa 123</p>
          <p className="mt-4 text-sm text-muted">
            A crisp, neutral geometric sans for body text, labels and buttons. Uppercase labels use wide letter-spacing.
          </p>
        </div>
      </div>
    </div>
  );
}
