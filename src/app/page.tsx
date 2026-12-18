import Image from "next/image";
import Link from "next/link";
import heroMobileImg from "@/../public/images/hero-paddy-dawn-mobile.webp";
import heroDesktopImg from "@/../public/images/hero-paddy-dawn.webp";
import { Emblem } from "@/components/brand/Logo";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/sections/PageHero";
import { RiceTag } from "@/components/sections/RiceTag";
import { WhatWeHandle } from "@/components/sections/WhatWeHandle";
import { Button } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/icons";
import { InViewIcon, type InViewIconName } from "@/components/ui/InViewIcon";
import { Reveal } from "@/components/ui/Reveal";
import { audiences, rice, whatsappLink, workSteps } from "@/constants/site";

const audienceIcons: InViewIconName[] = ["house", "store", "chef-hat", "warehouse"];
const stepIcons: InViewIconName[] = ["sprout", "scan-search", "package", "truck"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-rice-100">
        {/* Painted dawn paddy background */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] sm:h-[640px] lg:h-[720px]">
          <Image
            src={heroDesktopImg}
            alt="Wide dawn view across ripe golden South Indian paddy fields, a winding flooded channel reflecting peach-gold sky, coconut palms and distant blue-green hills"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="mask-fade-bottom hidden object-cover object-center md:block"
          />
          <Image
            src={heroMobileImg}
            alt="Dawn view across ripe golden South Indian paddy fields and a flooded channel reflecting the morning sky"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="mask-fade-bottom object-cover object-center md:hidden"
          />
          <div className="grain-overlay mask-fade-bottom absolute inset-0" aria-hidden />
          {/* Soft ivory scrim so centred dark typography passes WCAG AA over the sky */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_38%,rgba(246,241,230,0.82)_0%,rgba(246,241,230,0.48)_55%,rgba(246,241,230,0)_100%)]"
          />
        </div>

        <div className="container-page relative z-10 flex flex-col items-center pt-12 pb-16 text-center sm:pt-20 sm:pb-24 lg:pt-24">
          <Reveal immediate>
            <Emblem priority sizes="(min-width: 640px) 152px, 120px" className="w-[120px] drop-shadow-[0_10px_24px_rgba(246,241,230,0.9)] sm:w-[152px]" />
          </Reveal>

          <Reveal immediate delay={80}>
            <h1 className="mt-5 max-w-[14ch] text-[clamp(2.85rem,7.2vw,5.9rem)] leading-[0.98] text-paddy-950">
              Good rice,{" "}
              <span className="relative inline-block">
                <em className="text-husk-700">honestly</em>
                {/* Brush stroke, drawn once on load */}
                <svg
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  aria-hidden
                  className="pointer-events-none absolute -bottom-[0.06em] left-[-2%] h-[0.2em] w-[104%] overflow-visible"
                >
                  <path
                    d="M6 16C58 9 112 5 168 8c44 2 86 7 126-4"
                    pathLength={1}
                    fill="none"
                    stroke="var(--color-husk-500)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="draw-stroke"
                  />
                </svg>
              </span>{" "}
              traded.
            </h1>
          </Reveal>

          <Reveal immediate delay={160}>
            <p className="mt-6 max-w-[36rem] text-[1.08rem] leading-relaxed text-paddy-950/85 sm:text-[1.14rem]">
              EM Rice Traders supplies quality rice to families, retailers and businesses. We source from trusted
              mills, check every lot and deliver on time, with fair weights and clear prices.
            </p>
          </Reveal>

          <Reveal immediate delay={240} className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/products">
              See our rice
            </Button>
            <Button
              href={whatsappLink("Hello EM Rice Traders, I would like a price quote.")}
              variant="outline"
              className="bg-rice-50/85 backdrop-blur-sm"
            >
              <WhatsApp className="h-[18px] w-[18px] text-[#1f9d55]" /> Get a quote
            </Button>
          </Reveal>

          <Reveal immediate delay={320} className="w-full max-w-xl">
            <dl className="mt-10 grid grid-cols-3 sm:mt-14 divide-x divide-line border-t border-line pt-6">
              {[
                ["6", "Rice varieties"],
                ["Retail", "& bulk orders"],
                ["WhatsApp", "quotes & orders"],
              ].map(([k, v]) => (
                <div key={v} className="px-2 sm:px-4">
                  <dt className="font-display text-[1.45rem] leading-none text-paddy-900 sm:text-[1.65rem]">{k}</dt>
                  <dd className="mt-2 text-[0.76rem] text-muted sm:text-[0.82rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

        </div>
      </section>

      {/* Variety marquee */}
      <div
        className="overflow-hidden border-y border-paddy-950 bg-paddy-900 py-5 text-rice-100"
        aria-hidden
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...rice, ...rice, ...rice, ...rice].map((r, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-2xl italic">
              {r.name}
              <svg viewBox="0 0 24 10" className="h-2.5 w-6 fill-husk-500">
                <ellipse cx="12" cy="5" rx="11" ry="4" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      {/* Statement */}
      <section className="container-page py-16 sm:py-32">
        <div className="grid gap-5 sm:gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow text-husk-700">Who we are</p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-9">
            <p className="font-display text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.22] tracking-[-0.015em] text-paddy-900">
              We are a rice trading and supply business. The work is simple:{" "}
              <span className="text-muted">find good rice, check it properly and get it to the people who need it,</span>{" "}
              at a fair price and on time.
            </p>
            <Link
              href="/about"
              className="mt-10 inline-block text-[0.95rem] font-semibold text-paddy-800 transition-colors hover:text-husk-700"
            >
              <span className="link-wave">More about us</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Varieties */}
      <section className="border-t border-line bg-rice-200/40 py-16 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Our rice"
                title={
                  <>
                    Varieties for every
                    <br className="hidden sm:block" /> kitchen and counter
                  </>
                }
              />
            </Reveal>
            <Reveal delay={100} className="hidden md:block">
              <Button href="/products" variant="outline">
                All six varieties
              </Button>
            </Reveal>
          </div>

          {/* Phones: a swipe row with the next card peeking in. Tablets: two up. Desktop: three. */}
          <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-14 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {rice.slice(0, 3).map((r, i) => (
              <Reveal
                key={r.slug}
                delay={i * 90}
                className={`w-[80%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none ${i === 2 ? "md:max-lg:hidden" : ""}`}
              >
                <RiceTag item={r} index={i} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 md:hidden">
            <Button href="/products" variant="outline" className="w-full">
              See all six varieties
            </Button>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="container-page py-16 sm:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Who we supply"
            title="From one bag to a full load"
            intro="Whether you cook for a family or stock a shop, you get the same rice, checked the same way."
          />
        </Reveal>
        <div className="mt-8 grid border-t border-line sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => (
            <Reveal
              key={a.title}
              delay={i * 80}
              className="border-b border-line py-6 sm:py-8 sm:pr-6 sm:even:pl-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <div data-icon-trigger className="flex h-full gap-4 sm:flex-col sm:gap-0">
                <div className="flex shrink-0 items-center justify-between self-start sm:self-auto">
                  <span className="hidden font-display text-[1.5rem] leading-none text-husk-600 italic sm:block">
                    0{i + 1}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-paddy-100 text-paddy-800 sm:h-10 sm:w-10">
                    <InViewIcon name={audienceIcons[i]} delay={i * 120} className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[1.45rem] leading-tight text-paddy-900 sm:mt-6 sm:text-[1.65rem]">
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted sm:mt-3 sm:text-[0.95rem]">{a.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What we handle — drifting pills over painted haze */}
      <WhatWeHandle />

      {/* Process */}
      <section className="paper-dark relative overflow-hidden py-24 text-rice-100 sm:py-32">
        <div className="container-page relative">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                light
                eyebrow="How we work"
                title="Four steps between the mill and you"
                intro="Every bag goes through the same steps. It is unglamorous work, and it is why the rice is the same every time."
              />
            </Reveal>
          </div>
          <ol className="relative mt-10 grid gap-7 sm:mt-16 sm:gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {workSteps.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 110} className="relative">
                <div data-icon-trigger className="flex h-full flex-col border-t border-rice-100/15 pt-5 sm:pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:block">
                      <span className="font-display text-[2.6rem] leading-[0.8] text-husk-400 italic sm:text-[3.4rem]">
                        {i + 1}
                      </span>
                      <h3 className="font-display text-[1.6rem] leading-none text-rice-50 sm:mt-8 sm:text-[1.9rem]">
                        {p.title}
                      </h3>
                    </div>
                    <InViewIcon name={stepIcons[i]} delay={i * 120} className="h-6 w-6 shrink-0 text-rice-200/70" />
                  </div>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-rice-200/75 sm:mt-4">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy */}
      <section className="container-page py-24 text-center sm:py-32">
        <Reveal>
          <Emblem sizes="(min-width: 640px) 224px, 176px" className="mx-auto block w-44 sm:w-56" />
          <blockquote className="mx-auto mt-10 max-w-4xl font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.06] text-paddy-900">
            &ldquo;The ripest paddy <em className="text-husk-700">bows</em> the lowest.&rdquo;
          </blockquote>
          <p className="mx-auto mt-8 max-w-lg text-[1rem] leading-relaxed text-muted">
            An old saying from the fields, and how we try to work. However much we grow, every customer and every bag
            gets the same care.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
