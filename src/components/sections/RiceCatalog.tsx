"use client";

import { useRef, useState } from "react";
import { RiceTag } from "@/components/sections/RiceTag";
import { CookingPot, LayoutGrid, Sparkles, Sun, type IconHandle } from "@/components/ui/icons";
import { rice, type RiceCategory } from "@/constants/site";

const filters: { key: "All" | RiceCategory; Icon: typeof LayoutGrid }[] = [
  { key: "All", Icon: LayoutGrid },
  { key: "Raw", Icon: Sun },
  { key: "Boiled", Icon: CookingPot },
  { key: "Aromatic", Icon: Sparkles },
];

export function RiceCatalog() {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("All");
  const iconRefs = useRef<Record<string, IconHandle | null>>({});

  const items = rice
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => active === "All" || r.category === active);

  return (
    <div>
      {/* Phones: one swipeable row pinned under the header; wraps freely from sm up */}
      <div
        role="group"
        aria-label="Filter rice by type"
        className="no-scrollbar sticky top-[76px] z-20 -mx-5 flex gap-2 overflow-x-auto bg-rice-100/92 px-5 py-3 backdrop-blur-md sm:static sm:mx-0 sm:flex-wrap sm:overflow-visible sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
      >
        {filters.map(({ key, Icon }) => {
          const count = key === "All" ? rice.length : rice.filter((r) => r.category === key).length;
          const on = active === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setActive(key);
                void iconRefs.current[key]?.startAnimation();
              }}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 sm:px-5 text-[0.88rem] font-semibold transition-colors duration-300 ${
                on ? "bg-paddy-800 text-rice-50" : "bg-rice-50 text-paddy-800 ring-1 ring-line hover:ring-paddy-800/40"
              }`}
            >
              <Icon
                ref={(el) => {
                  iconRefs.current[key] = el;
                }}
                play={on}
                className="h-4 w-4"
              />
              {key}
              <span className={`text-[0.72rem] ${on ? "text-husk-400" : "text-muted"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {items.map(({ r, i }) => (
          <RiceTag key={r.slug} item={r} index={i} detailed compact />
        ))}
      </div>
    </div>
  );
}
