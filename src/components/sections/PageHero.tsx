import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: StaticImageData; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="paper relative overflow-hidden border-b border-line">
      {image && (
        <div className="pointer-events-none relative h-56 w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[54%] lg:w-[50%]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-center md:mask-fade-left"
          />
          <div className="grain-overlay absolute inset-0" aria-hidden />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-rice-100 via-rice-100/20 to-transparent md:bg-gradient-to-r md:from-rice-100 md:via-rice-100/35 md:to-transparent"
          />
        </div>
      )}

      <div className="container-page relative z-10 pt-10 pb-14 sm:pt-20 sm:pb-24">
        <nav aria-label="Breadcrumb" className="text-[0.78rem] text-muted">
          <Link href="/" className="hover:text-paddy-800">
            Home
          </Link>
          <span className="mx-2 text-rice-300">/</span>
          <span className="text-paddy-800">{eyebrow}</span>
        </nav>
        <p className="eyebrow mt-8 text-husk-700 sm:mt-10">{eyebrow}</p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.02] text-paddy-900">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-ink/80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={`eyebrow ${light ? "text-husk-400" : "text-husk-700"}`}>{eyebrow}</p>
      <h2
        className={`mt-5 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] ${light ? "text-rice-50" : "text-paddy-900"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 max-w-xl text-[1.02rem] leading-relaxed ${light ? "text-rice-200/75" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
