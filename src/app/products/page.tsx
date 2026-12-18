import type { Metadata } from "next";
import productsStillLifeImg from "@/../public/images/products-still-life.webp";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero, SectionHeading } from "@/components/sections/PageHero";
import { RiceCatalog } from "@/components/sections/RiceCatalog";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Rice",
  description:
    "Ponni raw and boiled rice, Sona Masoori, idli rice, Seeraga Samba and Basmati, supplied by EM Rice Traders for homes, retailers and businesses.",
};

const guide = [
  {
    title: "Raw rice",
    body: "Milled straight from paddy. Soft, light and quick to cook. Best for everyday meals, variety rice and sweet pongal.",
  },
  {
    title: "Boiled rice",
    body: "Paddy is soaked and steamed before milling. The grain turns firmer and more nutritious and holds well for daily and bulk cooking.",
  },
  {
    title: "Aromatic rice",
    body: "Naturally fragrant varieties like Seeraga Samba and Basmati, kept for biryani, pulao and festive cooking.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our rice"
        title={
          <>
            The right grain for <em className="text-husk-700">every</em> pot
          </>
        }
        intro="A focused range of the rice South Indian kitchens use most. Prices change with the market, so message us for today’s rate."
        image={{
          src: productsStillLifeImg,
          alt: "Still life of brass and wooden rice measures filled with different rice varieties on a wooden table beside a jute sack",
        }}
      />

      <section className="container-page pt-6 pb-16 sm:py-24">
        <RiceCatalog />
        <p className="mt-10 text-[0.95rem] text-muted">
          Looking for a variety that is not listed? Ask us and we will source it for you.
        </p>
      </section>

      <section className="border-y border-line bg-rice-200/40 py-16 sm:py-28">
        <div className="container-page grid gap-10 sm:gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="A quick guide" title="Raw, boiled or aromatic?" />
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {guide.map((g, i) => (
              <Reveal key={g.title} delay={i * 90} className="border-t border-paddy-800/20 pt-6">
                <h3 className="font-display text-[1.6rem] text-paddy-900">{g.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{g.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ask for today’s price" body="Send us the variety and quantity on WhatsApp and we will reply with the current rate and delivery time." />
    </>
  );
}
