"use client";

import { useState } from "react";
import { Plus } from "@/components/ui/icons";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t border-line lg:col-span-8">
      {items.map((f, i) => {
        const isOpen = openIndex === i;
        return (
          <details
            key={f.q}
            open={isOpen}
            onToggle={(e) => {
              const el = e.currentTarget;
              if (el.open) setOpenIndex(i);
              else if (openIndex === i) setOpenIndex(null);
            }}
            className="group border-b border-line"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-[1.35rem] leading-snug text-paddy-900">{f.q}</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-transform duration-300 group-open:rotate-45">
                <Plus play={isOpen} className="h-4 w-4 text-paddy-800" />
              </span>
            </summary>
            <p className="max-w-2xl pb-7 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
          </details>
        );
      })}
    </div>
  );
}
