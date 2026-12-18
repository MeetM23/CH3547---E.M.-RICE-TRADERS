"use client";

import { useEffect, useRef } from "react";
import type { DistributiveOmit, IconHandle, IconProps } from "pulsoicon-react";
import {
  BadgeCheck,
  CalendarSync,
  ChefHat,
  Gift,
  House,
  IndianRupee,
  Layers,
  Package,
  PackageOpen,
  Scale,
  ScanSearch,
  Sprout,
  Store,
  Truck,
  Warehouse,
  Clock,
} from "@/components/ui/icons";

const ICONS = {
  "badge-check": BadgeCheck,
  "calendar-sync": CalendarSync,
  "chef-hat": ChefHat,
  clock: Clock,
  gift: Gift,
  house: House,
  "indian-rupee": IndianRupee,
  layers: Layers,
  package: Package,
  "package-open": PackageOpen,
  scale: Scale,
  "scan-search": ScanSearch,
  sprout: Sprout,
  store: Store,
  truck: Truck,
  warehouse: Warehouse,
} as const;

export type InViewIconName = keyof typeof ICONS;

type Props = DistributiveOmit<IconProps, "animated" | "autoAnimated" | "play"> & {
  name: InViewIconName;
  delay?: number;
};

/** Plays once when scrolled into view (staggered via `delay`), and again on hover/focus of its container. */
export function InViewIcon({ name, delay = 0, ...props }: Props) {
  const Icon = ICONS[name];
  const icon = useRef<IconHandle>(null);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = anchor.current;
    if (!element) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Wait for the section's fade-in + optional row stagger so the motion is seen.
        timer = setTimeout(() => {
          void icon.current?.startAnimation().then(() => icon.current?.stopAnimation());
        }, 420 + delay);
      },
      { threshold: 0.7 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return (
    <span ref={anchor} className="inline-flex shrink-0">
      <Icon ref={icon} {...props} />
    </span>
  );
}
