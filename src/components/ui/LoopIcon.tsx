"use client";

import { useEffect, useRef } from "react";
import type { DistributiveOmit, IconHandle, IconProps } from "pulsoicon-react";
import { ChevronDown, Phone, WhatsApp } from "@/components/ui/icons";

const ICONS = {
  "chevron-down": ChevronDown,
  phone: Phone,
  whatsapp: WhatsApp,
} as const;

export type LoopIconName = keyof typeof ICONS;

type Props = DistributiveOmit<IconProps, "animated" | "autoAnimated" | "play"> & {
  name: LoopIconName;
  intervalMs?: number;
};

/** Plays periodically while visible on screen and tab is active; respects prefers-reduced-motion. */
export function LoopIcon({ name, intervalMs = 6000, ...props }: Props) {
  const Icon = ICONS[name];
  const icon = useRef<IconHandle>(null);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let visible = false;
    let timer: ReturnType<typeof setInterval> | null = null;

    const trigger = () => {
      if (!visible || document.hidden || mq.matches) return;
      void icon.current?.startAnimation().then(() => icon.current?.stopAnimation());
    };

    const startTimer = () => {
      if (timer) return;
      timer = setInterval(trigger, intervalMs);
    };

    const stopTimer = () => {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) startTimer();
        else stopTimer();
      },
      { threshold: 0.25 },
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) stopTimer();
      else if (visible) startTimer();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stopTimer();
    };
  }, [intervalMs]);

  return (
    <span ref={anchor} className="inline-flex shrink-0">
      <Icon ref={icon} autoAnimated={false} {...props} />
    </span>
  );
}
