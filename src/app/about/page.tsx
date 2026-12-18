import type { Metadata } from "next";
import aboutGodownImg from "@/../public/images/about-godown.webp";
import { Emblem } from "@/components/brand/Logo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero, SectionHeading } from "@/components/sections/PageHero";
import { InViewIcon, type InViewIconName } from "@/components/ui/InViewIcon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "EM Rice Traders is a rice trading and supply business serving households, retailers and businesses with quality rice, fair weights and clear prices.",
};

const promises: { title: string; body: string; icon: InViewIconName }[] = [
  { title: "Fair weight", body: "Every bag weighed and sealed to the right amount.", icon: "scale" },
  { title: "Clear pricing", body: "One price for the day, with no surprises on the bill.", icon: "indian-rupee" },
  { title: "Consistent quality", body: "The same grain from one order to the next.", icon: "badge-check" },
  { title: "On-time delivery", body: "We tell you when it will arrive, and it does.", icon: "clock" },
];

const values = [
  {
    title: "Quality comes first",
    body: "We would rather lose a sale than send rice we are not proud of. Every lot is checked for grain size, colour, moisture and broken grains before it reaches you.",
  },
  {
    title: "Honest dealing",
    body: "Rice is a daily need, and buying it should be simple. We quote clearly, weigh correctly and stand by what we sell.",
  },
  {
    title: "Relationships, not transactions",
    body: "Our best customers come back every month. We remember what you buy, plan stock around you and pick up when you call.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            A rice business built on <em className="text-husk-700">trust</em>
          </>
        }
        intro="EM Rice Traders trades and supplies quality rice to customers and retailers. We do one thing, and we try to do it better than anyone else nearby."
        image={{
          src: aboutGodownImg,
          alt: "Inside a rice godown with stacked jute sacks, a wooden weighing scale and warm morning sunlight through a high window",
        }}
      />

      <section className="container-page py-16 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-husk-700">Our story</p>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] text-paddy-900">
                Rice is on every plate, every day. That is why it deserves care.
              </h2>
            </Reveal>
            <Reveal delay={100} className="mt-8 space-y-5 text-[1.05rem] leading-[1.8] text-ink/80">
              <p>
                EM Rice Traders began with a simple idea: people should be able to buy good rice without worrying about
                weight, quality or price. We work between the mills that produce rice and the homes, shops and kitchens
                that depend on it.
              </p>
              <p>
                We buy from suppliers we know and check each lot ourselves. Once rice meets our standard, we pack it
                cleanly and deliver it when we say we will. When a variety is not up to the mark in a particular season,
                we tell you honestly and suggest something better.
              </p>
              <p>
                Today we serve families, retail shops, hotels, caterers and wholesale buyers, from a single bag to a full
                load.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="lg:col-span-5">
            <aside className="paper-dark rounded-[24px] p-8 text-rice-100 sm:p-10 lg:sticky lg:top-28">
              <div className="flex items-center gap-4">
                <Emblem tone="ivory" monogram={false} sizes="72px" className="h-16 shrink-0" />
                <div>
                  <p className="text-[0.66rem] font-semibold tracking-[0.22em] text-husk-400 uppercase">Our promise</p>
                  <p className="font-display text-2xl text-rice-50">With every order</p>
                </div>
              </div>
              <ul className="mt-8 divide-y divide-rice-100/10 border-t border-rice-100/10">
                {promises.map((p, i) => (
                  <li key={p.title} data-icon-trigger className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paddy-900 text-husk-500 ring-1 ring-rice-100/10">
                      <InViewIcon name={p.icon} delay={i * 120} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-rice-50">{p.title}</p>
                      <p className="mt-1 text-[0.92rem] text-rice-200/70">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-rice-200/40 py-16 sm:py-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="What we stand for" title="Three things we do not compromise on" />
          </Reveal>
          <div className="mt-10 grid gap-9 sm:mt-16 sm:gap-12 md:grid-cols-3 md:gap-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="flex items-baseline gap-4 md:block">
                  <p className="font-display text-[2.8rem] leading-none text-husk-500/80 italic md:text-[4.5rem]" aria-hidden>
                    {i + 1}
                  </p>
                  <h3 className="font-display text-[1.55rem] leading-tight text-paddy-900 md:mt-6 md:text-[1.75rem]">
                    {v.title}
                  </h3>
                </div>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-muted md:mt-4 md:text-[0.98rem]">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-32">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Our mark"
              title="A stamp you can trust"
              intro="Rice traders have always stamped their mark on the sacks they sell, as a promise that what is inside is what was agreed. Our seal follows that tradition: two sheaves of ripe paddy, bowed and tied together, framing a field at sunrise with our initials at its heart. When you see it on a bag, you know who stands behind it."
            />
          </Reveal>
          <Reveal delay={120} className="order-1 flex justify-center lg:order-2">
            <div className="relative grid w-full max-w-[300px] place-items-center sm:max-w-[460px]">
              <span
                aria-hidden
                className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(211,162,78,0.22)_0%,rgba(211,162,78,0)_70%)]"
              />
              <Emblem sizes="(min-width: 640px) 460px, 300px" className="relative w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let’s talk about the rice you need" />
    </>
  );
}
