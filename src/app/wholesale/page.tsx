import type { Metadata } from "next";
import wholesaleYardImg from "@/../public/images/wholesale-mill-yard.webp";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero, SectionHeading } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/icons";
import { InViewIcon, type InViewIconName } from "@/components/ui/InViewIcon";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/constants/site";

export const metadata: Metadata = {
  title: "Wholesale & Bulk Supply",
  description:
    "Bulk rice supply for retailers, hotels, caterers and wholesale buyers. Consistent lots, packing to your needs and dependable delivery from EM Rice Traders.",
};

const steps = [
  ["Tell us what you need", "Variety, quantity, packing and where it should be delivered."],
  ["Get a clear quote", "Today’s price and a delivery date, in writing on WhatsApp or email."],
  ["Confirm your order", "We set aside a checked lot for you and pack it."],
  ["Receive on time", "Delivered as agreed. Repeat orders get easier every time."],
];

const benefits: { title: string; body: string; icon: InViewIconName }[] = [
  {
    title: "Consistent lots",
    body: "The grain you approved is the grain you get, so your customers taste no difference from month to month.",
    icon: "layers",
  },
  {
    title: "Packing to your needs",
    body: "Bag sizes for retail shelves or for kitchens. Tell us what works for you.",
    icon: "package-open",
  },
  {
    title: "Regular supply",
    body: "Set up a weekly or monthly order and we plan our stock around you, so you are never caught short.",
    icon: "calendar-sync",
  },
  {
    title: "Samples first",
    body: "Ask for a sample before a large order and see the quality for yourself.",
    icon: "gift",
  },
];

const faqs = [
  {
    q: "What is the minimum order for wholesale prices?",
    a: "It depends on the variety and the season. Tell us roughly how much you need each month and we will suggest the best option.",
  },
  {
    q: "Do you deliver?",
    a: "Yes. Share your location when you enquire and we will confirm the delivery time and any charges with your quote.",
  },
  {
    q: "Why do rice prices change?",
    a: "Rice is a farm product, so prices move with harvests, seasons and market demand. That is why we quote the day’s rate instead of printing a fixed price list.",
  },
  {
    q: "Can you supply varieties that are not on your list?",
    a: "Often, yes. Tell us what you are looking for and we will check with our suppliers.",
  },
  {
    q: "How do I place a repeat order?",
    a: "A WhatsApp message is enough. We keep a note of your usual variety and packing, so reordering takes a minute.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <PageHero
        eyebrow="Wholesale"
        title={
          <>
            Bulk supply for shops, hotels <em className="text-husk-700">&amp;</em> traders
          </>
        }
        intro="When rice is part of your business, you need a supplier who is consistent, honest and easy to reach. That is the job we take on."
        image={{
          src: wholesaleYardImg,
          alt: "Morning at a South Indian rice mill yard with golden paddy drying and a bullock cart loaded with jute sacks",
        }}
      >
        <div className="mt-9">
          <Button href={whatsappLink("Hello EM Rice Traders, I would like a wholesale quote.")}>
            <WhatsApp className="h-[18px] w-[18px] text-husk-400" /> Request a wholesale quote
          </Button>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-32">
        <Reveal>
          <SectionHeading eyebrow="Ordering" title="How a bulk order works" />
        </Reveal>
        <ol className="mt-8 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {steps.map(([t, b], i) => (
            <Reveal
              as="li"
              key={t}
              delay={i * 90}
              className="relative flex gap-4 overflow-hidden rounded-[20px] bg-rice-50 p-5 ring-1 ring-line sm:block sm:p-7"
            >
              <span
                className="w-9 shrink-0 font-display text-[2rem] leading-[0.9] text-husk-600 italic sm:w-auto sm:text-[3.6rem] sm:leading-none sm:text-paddy-800/10 sm:not-italic"
                aria-hidden
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-[1.4rem] leading-tight text-paddy-900 sm:mt-5 sm:text-[1.45rem]">{t}</h3>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted sm:mt-3 sm:text-[0.94rem]">{b}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="paper-dark py-24 text-rice-100 sm:py-32">
        <div className="container-page grid gap-10 sm:gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              light
              eyebrow="Why trade with us"
              title="A supplier you do not have to chase"
              intro="Retailers and kitchens run on routine. We work to fit into yours, quietly and reliably."
            />
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-[20px] bg-rice-100/10 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 80} className="bg-paddy-800 p-5 sm:p-8">
                <div data-icon-trigger className="flex h-full gap-4 sm:flex-col sm:gap-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paddy-900 text-husk-500 ring-1 ring-rice-100/10">
                    <InViewIcon name={b.icon} delay={i * 120} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.4rem] leading-tight text-rice-50 sm:mt-6 sm:text-[1.5rem]">{b.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-rice-200/75 sm:mt-3 sm:text-[0.94rem]">{b.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions buyers ask" />
          </Reveal>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand title="Ready to set up a regular supply?" />
    </>
  );
}
