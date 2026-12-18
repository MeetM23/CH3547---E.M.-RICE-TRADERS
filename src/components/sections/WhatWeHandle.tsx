import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import hazeImg from "@/../public/images/haze-green-gold.webp";
import {
  CookingPot,
  Layers,
  Leaf,
  Package,
  Scale,
  Sparkles,
  Sprout,
  Truck,
  Warehouse,
  WhatsApp,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

type PillItem = {
  label: string;
  href: string;
  Icon: typeof Sprout;
  pos: string;
  style: CSSProperties;
};

const pills: PillItem[] = [
  {
    label: "Ponni & Sona Masoori",
    href: "/products#ponni-raw",
    Icon: Sprout,
    pos: "top-[10%] left-[6%]",
    style: { "--dx": "12px", "--dy": "-8px", "--dur": "13s", "--delay": "-1s" } as CSSProperties,
  },
  {
    label: "Idli rice",
    href: "/products#idli-rice",
    Icon: CookingPot,
    pos: "top-[13%] right-[9%]",
    style: { "--dx": "-10px", "--dy": "9px", "--dur": "11s", "--delay": "-3s" } as CSSProperties,
  },
  {
    label: "Seeraga Samba",
    href: "/products#seeraga-samba",
    Icon: Sparkles,
    pos: "top-[32%] left-[3%]",
    style: { "--dx": "9px", "--dy": "10px", "--dur": "14s", "--delay": "-5s" } as CSSProperties,
  },
  {
    label: "Basmati",
    href: "/products#basmati",
    Icon: Leaf,
    pos: "top-[34%] right-[4%]",
    style: { "--dx": "-12px", "--dy": "-7px", "--dur": "12s", "--delay": "-2s" } as CSSProperties,
  },
  {
    label: "Retail packing",
    href: "/wholesale",
    Icon: Package,
    pos: "bottom-[31%] left-[5%]",
    style: { "--dx": "11px", "--dy": "-9px", "--dur": "15s", "--delay": "-4s" } as CSSProperties,
  },
  {
    label: "Bulk orders",
    href: "/wholesale",
    Icon: Warehouse,
    pos: "bottom-[33%] right-[3%]",
    style: { "--dx": "-9px", "--dy": "11px", "--dur": "13s", "--delay": "-6s" } as CSSProperties,
  },
  {
    label: "Door delivery",
    href: "/wholesale",
    Icon: Truck,
    pos: "bottom-[11%] left-[12%]",
    style: { "--dx": "10px", "--dy": "8px", "--dur": "11.5s", "--delay": "-2.5s" } as CSSProperties,
  },
  {
    label: "Fair weight",
    href: "/about",
    Icon: Scale,
    pos: "bottom-[9%] right-[12%]",
    style: { "--dx": "-11px", "--dy": "-8px", "--dur": "14.5s", "--delay": "-7s" } as CSSProperties,
  },
  {
    label: "Same-lot supply",
    href: "/wholesale",
    Icon: Layers,
    pos: "top-[1%] left-[41%]",
    style: { "--dx": "8px", "--dy": "7px", "--dur": "12.5s", "--delay": "-4.5s" } as CSSProperties,
  },
  {
    label: "WhatsApp quotes",
    href: "/contact",
    Icon: WhatsApp,
    pos: "bottom-[1%] left-[43%]",
    style: { "--dx": "-8px", "--dy": "-7px", "--dur": "13.5s", "--delay": "-1.5s" } as CSSProperties,
  },
];

function PillLink({ item, className = "" }: { item: PillItem; className?: string }) {
  const { Icon } = item;
  return (
    <Link
      href={item.href}
      style={item.style}
      className={`inline-flex items-center gap-2.5 rounded-full bg-rice-50/92 px-4 py-2.5 text-[0.86rem] font-semibold whitespace-nowrap text-paddy-900 shadow-[0_10px_28px_-14px_rgba(15,33,22,0.45)] ring-1 ring-paddy-900/10 backdrop-blur-sm transition-colors duration-300 hover:bg-rice-50 hover:ring-paddy-800/30 ${className}`}
    >
      <Icon className="h-4 w-4 shrink-0 text-paddy-800" />
      <span>{item.label}</span>
    </Link>
  );
}

export function WhatWeHandle() {
  const rowA = pills.slice(0, 5);
  const rowB = pills.slice(5);

  return (
    <section className="relative overflow-hidden border-y border-line bg-paddy-100 py-14 sm:py-28">
      <Image
        src={hazeImg}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div className="grain-overlay absolute inset-0" aria-hidden />

      <div className="container-page relative z-10">
        <div className="relative mx-auto flex min-h-[260px] max-w-5xl flex-col items-center justify-center lg:min-h-[480px]">
          {/* Centred heading */}
          <Reveal className="relative z-10 mx-auto max-w-xl rounded-3xl bg-rice-50/45 px-6 py-8 text-center backdrop-blur-[2px] lg:bg-transparent lg:backdrop-blur-none">
            <p className="eyebrow text-paddy-800">What we handle</p>
            <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.08] text-paddy-950">
              Everything between the mill and your shelf
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.98rem] leading-relaxed text-paddy-900/85">
              From single family bags to scheduled wholesale loads, every variety is checked lot by lot.
            </p>
          </Reveal>

          {/* Desktop: drifting floating pills */}
          <div className="hidden lg:block">
            {pills.map((item) => (
              <div key={item.label} style={item.style} className={`pill-drift absolute ${item.pos}`}>
                <PillLink item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: two-row horizontal marquee */}
      <div className="relative z-10 mt-8 space-y-3 lg:hidden">
        <div className="overflow-hidden">
          <div className="animate-marquee-slow flex w-max gap-3 px-3 hover:[animation-play-state:paused]">
            {[...rowA, ...rowA].map((item, i) => (
              <PillLink key={`a-${i}-${item.label}`} item={item} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="animate-marquee-reverse flex w-max gap-3 px-3 hover:[animation-play-state:paused]">
            {[...rowB, ...rowB].map((item, i) => (
              <PillLink key={`b-${i}-${item.label}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
