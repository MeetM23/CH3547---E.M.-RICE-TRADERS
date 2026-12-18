"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Close, Mail, Menu, Phone, WhatsApp, type IconHandle } from "@/components/ui/icons";
import { LoopIcon } from "@/components/ui/LoopIcon";
import { nav, site, whatsappLink } from "@/constants/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuIconRef = useRef<IconHandle>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    // Lock scrolling on <html>, not <body>: overflow on body breaks the sticky header.
    const root = document.documentElement;
    root.style.overflow = open ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="hidden bg-paddy-900 text-rice-200 md:block">
        <div className="container-page flex h-9 items-center justify-between text-[0.75rem] tracking-[0.02em]">
          <p className="text-rice-200/70">Quality rice for homes, retailers and businesses</p>
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-husk-300">
              <LoopIcon name="phone" intervalMs={7500} className="h-3.5 w-3.5" /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-husk-300">
              <Mail className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          open
            ? "bg-rice-100 shadow-[0_1px_0_var(--color-line)]"
            : scrolled
              ? "bg-rice-100/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
              : "bg-rice-100"
        }`}
      >
        <div className="container-page flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="EM Rice Traders, home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors ${
                  isActive(item.href) ? "text-paddy-800" : "text-muted hover:text-paddy-800"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-px bg-husk-600" aria-hidden />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink("Hello EM Rice Traders, I would like to enquire about rice.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-2 rounded-full bg-paddy-800 px-5 text-[0.86rem] font-semibold text-rice-50 transition-colors hover:bg-paddy-900 sm:inline-flex"
            >
              <WhatsApp className="h-4 w-4 text-husk-400" />
              Get a quote
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen((v) => !v);
                void menuIconRef.current?.startAnimation();
              }}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-paddy-800/20 text-paddy-800 lg:hidden"
            >
              {open ? <Close ref={menuIconRef} className="h-5 w-5" /> : <Menu ref={menuIconRef} className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="paper-dark absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain text-rice-100 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex flex-col py-6">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-baseline justify-between border-b border-rice-100/10 py-5"
              >
                <span className={`font-display text-4xl ${isActive(item.href) ? "text-husk-400" : ""}`}>
                  {item.label}
                </span>
                <span className="text-xs tracking-[0.2em] text-rice-100/40">0{i + 1}</span>
              </Link>
            ))}
            <div className="mt-10 space-y-3 text-sm">
              <a href={site.phoneHref} className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-husk-400" /> {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all">
                <Mail className="h-4 w-4 shrink-0 text-husk-400" /> {site.email}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
