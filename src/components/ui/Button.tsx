import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "outline-light" | "ghost";

/*
 * Outline buttons fill from the bottom on hover, like grain poured into a sack.
 * The fill is a ::before layer under the label, so text colour can cross-fade with it.
 */
const fill =
  "relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-y-100 focus-visible:before:scale-y-100";

const styles: Record<Variant, string> = {
  primary: "bg-paddy-800 text-rice-50 hover:bg-paddy-900",
  gold: "bg-husk-500 text-paddy-950 hover:bg-husk-400",
  outline: `${fill} border border-paddy-800/25 text-paddy-800 before:bg-paddy-800 hover:border-paddy-800 hover:text-rice-50`,
  "outline-light": `${fill} border border-rice-100/30 text-rice-50 before:bg-rice-100 hover:border-rice-100 hover:text-paddy-900`,
  ghost: "text-paddy-800 hover:text-husk-700",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const cls = `group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.92rem] font-semibold tracking-[0.01em] transition-colors duration-300 ${styles[variant]} ${className}`;
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
