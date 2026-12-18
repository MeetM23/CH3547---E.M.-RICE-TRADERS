import Image from "next/image";
import Link from "next/link";
import footerDuskImg from "@/../public/images/footer-dusk-field.webp";
import { Logo } from "@/components/brand/Logo";
import { Mail, Phone, WhatsApp } from "@/components/ui/icons";
import { nav, rice, site, whatsappLink } from "@/constants/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-paddy-900 text-rice-100">
      <Image
        src={footerDuskImg}
        alt="Dusk over green South Indian paddy fields with a spreading banyan tree and a farmer resting on a bund"
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-bottom"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paddy-900/95 via-paddy-950/70 to-paddy-950/65"
      />
      <div className="grain-overlay absolute inset-0 opacity-60" aria-hidden />

      <div className="container-page relative z-10 pt-20 pb-10">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="light" emblemClassName="h-20" className="gap-4" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-rice-100/85">
              {site.description}
            </p>
            <a
              href={whatsappLink("Hello EM Rice Traders, I would like a price quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 text-sm font-semibold text-husk-300 transition-colors hover:text-husk-400"
            >
              <WhatsApp className="h-[18px] w-[18px]" />
              <span className="link-wave link-wave-light">Chat with us on WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-rice-200/70 uppercase">Pages</p>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline hover:text-rice-50">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-rice-200/70 uppercase">Our rice</p>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                {rice.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/products#${r.slug}`} className="link-underline hover:text-rice-50">
                      {r.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-rice-200/70 uppercase">Contact</p>
              <ul className="mt-5 space-y-4 text-[0.92rem]">
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-3 hover:text-rice-50">
                    <Phone className="h-4 w-4 text-husk-400" /> {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-rice-50"
                  >
                    <WhatsApp className="h-4 w-4 text-husk-400" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-rice-50">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-husk-400" />
                    <span>
                      {site.email.split("@")[0]}
                      <wbr />@{site.email.split("@")[1]}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-20 font-display text-[clamp(3rem,11vw,10rem)] leading-[0.85] whitespace-nowrap tracking-[-0.04em] text-rice-100/[0.08] select-none"
        >
          EM Rice Traders
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-rice-100/15 pt-6 text-xs text-rice-100/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>Rice trading &amp; supply</p>
        </div>
      </div>
    </footer>
  );
}
