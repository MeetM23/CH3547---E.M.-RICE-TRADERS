import Image from "next/image";
import ctaHazeImg from "@/../public/images/cta-dusk-haze.webp";
import { Emblem } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Phone, WhatsApp } from "@/components/ui/icons";
import { site, whatsappLink } from "@/constants/site";

export function CtaBand({
  title = "Need rice for your shop, kitchen or home?",
  body = "Tell us the variety and quantity. We will reply with today’s price and when we can deliver.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="container-page py-14 sm:py-28">
      <div className="relative overflow-hidden rounded-[28px] bg-paddy-900 px-6 py-12 sm:px-14 sm:py-20">
        <Image
          src={ctaHazeImg}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1240px) 1144px, 92vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paddy-950/90 via-paddy-900/70 to-paddy-950/35"
        />
        <div className="grain-overlay absolute inset-0 opacity-60" aria-hidden />
        <Emblem
          tone="ivory"
          monogram={false}
          sizes="440px"
          className="pointer-events-none absolute -right-20 -bottom-24 w-[300px] opacity-[0.14] sm:w-[440px]"
        />
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow text-husk-400">Enquiries</p>
          <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] text-rice-50">{title}</h2>
          <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-rice-100/85">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <Button
              href={whatsappLink("Hello EM Rice Traders, I would like a price quote.")}
              variant="gold"
              className="w-full sm:w-auto"
            >
              <WhatsApp className="h-[18px] w-[18px]" /> WhatsApp us
            </Button>
            <Button href={site.phoneHref} variant="outline-light" className="w-full sm:w-auto">
              <Phone className="h-[18px] w-[18px]" /> {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
