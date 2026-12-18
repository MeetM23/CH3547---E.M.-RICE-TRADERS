"use client";

import { useRef, useState } from "react";
import { Check, Copy, type IconHandle } from "@/components/ui/icons";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const iconRef = useRef<IconHandle>(null);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      void iconRef.current?.startAnimation();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-rice-200/80 px-3 text-[0.76rem] font-semibold text-paddy-800 transition-colors hover:bg-paddy-800 hover:text-rice-50"
    >
      {copied ? (
        <Check ref={iconRef} autoAnimated={false} className="h-3.5 w-3.5" />
      ) : (
        <Copy ref={iconRef} className="h-3.5 w-3.5" />
      )}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
