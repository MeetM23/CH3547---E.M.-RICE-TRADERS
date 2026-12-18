import Image, { type StaticImageData } from "next/image";
import basmatiImg from "@/../public/images/variety-basmati.webp";
import idliRiceImg from "@/../public/images/variety-idli-rice.webp";
import ponniBoiledImg from "@/../public/images/variety-ponni-boiled.webp";
import ponniRawImg from "@/../public/images/variety-ponni-raw.webp";
import seeragaSambaImg from "@/../public/images/variety-seeraga-samba.webp";
import sonaMasooriImg from "@/../public/images/variety-sona-masoori.webp";
import { Grain } from "@/components/art/Paddy";
import { WhatsApp } from "@/components/ui/icons";
import { whatsappLink, type Rice } from "@/constants/site";

const stamp: Record<Rice["category"], { label: string; tone: string }> = {
  Raw: { label: "Raw rice", tone: "text-paddy-700" },
  Boiled: { label: "Boiled rice", tone: "text-husk-700" },
  Aromatic: { label: "Aromatic", tone: "text-clay-500" },
};

const varietyArt: Record<string, { src: StaticImageData; alt: string }> = {
  "ponni-raw": {
    src: ponniRawImg,
    alt: "Brass rice measure filled with medium-slender ivory Ponni Raw Rice on a green banana leaf",
  },
  "ponni-boiled": {
    src: ponniBoiledImg,
    alt: "Brass rice measure filled with warm pale-amber Ponni Boiled Rice on a green banana leaf",
  },
  "sona-masoori": {
    src: sonaMasooriImg,
    alt: "Carved wooden rice measure with brass bands filled with pearly Sona Masoori Rice on a wooden table",
  },
  "idli-rice": {
    src: idliRiceImg,
    alt: "Brass rice measure filled with short, plump parboiled Idli Rice grains on a banana leaf",
  },
  "seeraga-samba": {
    src: seeragaSambaImg,
    alt: "Small brass rice measure filled with fine aromatic Seeraga Samba Rice grains on a wooden table",
  },
  basmati: {
    src: basmatiImg,
    alt: "Brass rice measure filled with extra-long, slender aged Basmati Rice grains on a banana leaf",
  },
};

/*
 * Product card styled as the paper tag tied to a rice sack.
 *
 * Mobile first: with `compact`, phones get a short side-by-side card (thumbnail beside the
 * name, details below, a full-width thumb-sized WhatsApp button) so a list of six is quick to
 * scan. From `sm` up, and always without `compact`, it is the tall tag with a large image.
 */
export function RiceTag({
  item,
  index,
  detailed = false,
  compact = false,
}: {
  item: Rice;
  index: number;
  detailed?: boolean;
  compact?: boolean;
}) {
  const { length, width } = item.shape;
  const art = varietyArt[item.slug];
  const ask = whatsappLink(`Hello EM Rice Traders, I would like the price and availability of ${item.name}.`);
  const c = (mobile: string, rest = "") => (compact ? `${mobile} ${rest}` : rest);

  return (
    <article
      id={item.slug}
      data-icon-trigger
      className={`group relative h-full scroll-mt-40 rounded-[20px] bg-rice-50 shadow-[0_1px_0_rgba(31,61,43,0.06),0_20px_40px_-28px_rgba(31,61,43,0.35)] ring-1 ring-line transition-transform duration-500 ease-[var(--ease-out-expo)] sm:flex sm:flex-col sm:p-7 sm:hover:-translate-y-1 ${
        compact ? "grid grid-cols-[88px_1fr] gap-x-4 p-4" : "flex flex-col p-5"
      }`}
    >
      <div
        className={`flex items-baseline justify-between gap-3 ${c("col-start-2 row-start-1 self-end sm:self-auto")}`}
      >
        <span
          className={`font-display leading-none text-husk-600 italic sm:text-[1.7rem] ${compact ? "text-[1.15rem]" : "text-[1.5rem]"}`}
          aria-hidden
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`text-[0.76rem] font-semibold sm:text-[0.8rem] ${stamp[item.category].tone}`}>
          {stamp[item.category].label}
        </span>
      </div>

      <div
        className={`relative grid place-items-center overflow-hidden bg-rice-200/60 sm:mt-6 sm:h-40 sm:w-auto sm:rounded-2xl ${
          compact
            ? "col-start-1 row-span-3 row-start-1 h-[88px] w-[88px] self-start rounded-xl sm:self-auto"
            : "mt-5 h-44 rounded-2xl"
        }`}
      >
        {art ? (
          <>
            <Image
              src={art.src}
              alt={art.alt}
              fill
              placeholder="blur"
              sizes={compact ? "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 88px" : "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 85vw"}
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            />
            <div className="grain-overlay absolute inset-0" aria-hidden />
          </>
        ) : (
          <svg viewBox="-110 -60 220 120" className="h-full w-full" aria-hidden>
            <Grain length={length} width={width} rotate={-18} x={-48} y={-4} />
            <Grain length={length} width={width} rotate={8} x={10} y={-16} />
            <Grain length={length} width={width} rotate={-4} x={42} y={24} />
            <Grain length={length} width={width} rotate={28} x={-20} y={30} />
          </svg>
        )}
      </div>

      <div className={`stitch -mx-5 mt-5 sm:-mx-7 sm:mt-6 ${c("hidden sm:block")}`} aria-hidden />

      <h3
        className={`font-display leading-tight text-paddy-900 sm:mt-5 sm:text-[1.75rem] ${
          compact ? "col-start-2 row-start-2 mt-1.5 text-[1.45rem]" : "mt-4 text-[1.6rem]"
        }`}
      >
        {item.name}
      </h3>
      {item.local && (
        <p
          className={`font-display text-muted italic sm:mt-1 sm:text-[1.02rem] ${
            compact ? "col-start-2 row-start-3 text-[0.98rem]" : "mt-0.5 text-[1rem]"
          }`}
        >
          {item.local}
        </p>
      )}

      {detailed && (
        <p className={`text-[0.92rem] leading-relaxed text-ink/80 sm:mt-4 sm:text-[0.94rem] ${c("col-span-2 mt-4", "mt-3")}`}>
          {item.note}
        </p>
      )}

      <dl className={`text-[0.86rem] sm:mt-5 sm:text-[0.88rem] ${c("col-span-2 mt-3", "mt-4 mb-4 sm:mb-0")}`}>
        <div className="flex gap-3 border-t border-line py-2.5">
          <dt className="w-[4.5rem] shrink-0 text-muted sm:w-20">Grain</dt>
          <dd className="text-ink">{item.grain}</dd>
        </div>
        <div className="flex gap-3 border-t border-line pt-2.5">
          <dt className="w-[4.5rem] shrink-0 text-muted sm:w-20">Best for</dt>
          <dd className="text-ink">{item.bestFor}</dd>
        </div>
      </dl>

      {/* Phones: a full-width, thumb-sized button */}
      <a
        href={ask}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex h-11 items-center justify-center gap-2.5 rounded-full bg-rice-200/70 text-[0.88rem] font-semibold text-paddy-900 transition-colors active:bg-rice-300 sm:hidden ${compact ? "col-span-2 mt-4" : "mt-auto"}`}
      >
        <WhatsApp className="h-[18px] w-[18px] text-[#1f9d55]" />
        Ask for today&rsquo;s price
      </a>
      {/* Larger screens: a quiet text link */}
      <a
        href={ask}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto hidden items-center gap-2.5 self-start pt-6 text-[0.88rem] font-semibold text-paddy-800 transition-colors hover:text-husk-700 sm:inline-flex"
      >
        <WhatsApp className="h-[18px] w-[18px] text-[#1f9d55]" />
        <span className="link-wave">Ask for today&rsquo;s price</span>
      </a>
    </article>
  );
}
