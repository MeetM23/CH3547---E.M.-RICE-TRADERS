import type { Metadata } from "next";
import contactRoadImg from "@/../public/images/contact-village-road.webp";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { CopyButton } from "@/components/ui/CopyButton";
import { Mail, Phone, WhatsApp } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or email EM Rice Traders for rice prices, bulk orders and delivery. Phone ${site.phoneDisplay}.`,
};

const channels = [
  {
    icon: WhatsApp,
    label: "WhatsApp",
    value: site.phoneDisplay,
    hint: "Fastest way to get today’s price",
    href: whatsappLink("Hello EM Rice Traders, I would like to enquire about rice."),
    copyValue: null,
  },
  {
    icon: Phone,
    label: "Call us",
    value: site.phoneDisplay,
    hint: "Talk to us directly",
    href: site.phoneHref,
    copyValue: site.phoneDisplay,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    hint: "For detailed or written quotes",
    href: `mailto:${site.email}`,
    copyValue: site.email,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s talk <em className="text-husk-700">rice</em>
          </>
        }
        intro="Tell us what you need and we will get back to you with prices, availability and delivery time."
        image={{
          src: contactRoadImg,
          alt: "Quiet village road between golden-green paddy fields at golden hour leading to a small shop in the distance",
        }}
      />

      <section className="container-page py-14 sm:py-28">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-12">
          <div className="space-y-4 self-start lg:sticky lg:top-28 lg:col-span-5">
            {channels.map((c, i) => {
              const [user, domain] = c.value.split("@");
              return (
                <Reveal key={c.label} delay={i * 80}>
                  {/* The whole card is the link (stretched ::after); Copy sits above it */}
                  <div
                    data-icon-trigger
                    className="group relative flex gap-4 rounded-[20px] bg-rice-50 p-5 ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_18px_40px_-28px_rgba(15,33,22,0.45)] hover:ring-paddy-800/35 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-husk-600 sm:gap-5 sm:p-6"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paddy-800 text-husk-400 sm:h-14 sm:w-14">
                      <c.icon className="h-[22px] w-[22px] sm:h-6 sm:w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex min-h-8 items-center justify-between gap-3">
                        <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">
                          {c.label}
                        </span>
                        {c.copyValue && (
                          <span className="relative z-10 -my-1">
                            <CopyButton value={c.copyValue} label={c.label} />
                          </span>
                        )}
                      </div>
                      <a
                        href={c.href}
                        {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="block font-display text-[1.4rem] leading-[1.15] text-paddy-900 outline-none after:absolute after:inset-0 after:rounded-[20px] after:content-[''] group-hover:text-paddy-800"
                      >
                        {domain ? (
                          <>
                            {user}
                            <wbr />@{domain}
                          </>
                        ) : (
                          c.value
                        )}
                      </a>
                      <p className="mt-1.5 text-[0.85rem] text-muted">{c.hint}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-[24px] bg-rice-200/50 p-5 ring-1 ring-line sm:p-10">
              <p className="eyebrow text-husk-700">Enquiry form</p>
              <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight text-paddy-900">
                Request a price quote
              </h2>
              <p className="mt-3 mb-8 max-w-md text-[0.96rem] text-muted">
                Fill in a few details and send them straight to us. We usually reply within working hours.
              </p>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
