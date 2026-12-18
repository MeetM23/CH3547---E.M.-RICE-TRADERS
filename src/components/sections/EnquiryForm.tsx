"use client";

import { useRef, useState, type FormEvent } from "react";
import { CircleAlert, Mail, Send, type IconHandle } from "@/components/ui/icons";
import { rice, site, whatsappLink } from "@/constants/site";

const buyerTypes = ["Household", "Retail shop", "Hotel / caterer", "Wholesale buyer", "Other"];

const field =
  "mt-2 block w-full rounded-xl border-0 bg-rice-50 px-4 py-3.5 text-[0.96rem] text-ink ring-1 ring-line transition-shadow placeholder:text-muted/60 focus:ring-2 focus:ring-paddy-800 focus:outline-none";
const label = "text-[0.78rem] font-semibold tracking-[0.06em] text-paddy-800";

export function EnquiryForm() {
  const [error, setError] = useState("");
  const sendRef = useRef<IconHandle>(null);
  const mailRef = useRef<IconHandle>(null);

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      "Hello EM Rice Traders, I have an enquiry.",
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `I am a: ${get("type")}`,
      `Variety: ${get("variety")}`,
      get("quantity") ? `Quantity: ${get("quantity")}` : null,
      get("message") ? `Message: ${get("message")}` : null,
    ];
    return lines.filter((l) => l !== null).join("\n");
  }

  function validate(form: HTMLFormElement) {
    if (!form.checkValidity()) {
      form.reportValidity();
      setError("Please fill in your name and phone number.");
      return false;
    }
    setError("");
    return true;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;
    void sendRef.current?.startAnimation();
    window.open(whatsappLink(compose(form)), "_blank", "noopener,noreferrer");
  }

  function sendEmail(form: HTMLFormElement | null) {
    if (!form || !validate(form)) return;
    void mailRef.current?.startAnimation();
    const subject = encodeURIComponent("Rice enquiry from website");
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(compose(form))}`;
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="grid gap-5 sm:grid-cols-2" id="enquiry-form">
      <label className="block">
        <span className={label}>Your name *</span>
        <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
      </label>
      <label className="block">
        <span className={label}>Phone number *</span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\s\-]{8,15}"
          className={field}
          placeholder="10-digit mobile"
        />
      </label>
      <label className="block">
        <span className={label}>I am a</span>
        <select name="type" className={field} defaultValue={buyerTypes[0]}>
          {buyerTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Rice variety</span>
        <select name="variety" className={field} defaultValue={rice[0].name}>
          {rice.map((r) => (
            <option key={r.slug}>{r.name}</option>
          ))}
          <option>Not sure, please suggest</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Approximate quantity</span>
        <input name="quantity" className={field} placeholder="e.g. 2 bags of 25 kg, or 1 tonne a month" />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Message</span>
        <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Delivery location, packing, timing…" />
      </label>

      {error && (
        <p role="alert" className="flex items-center gap-2 text-sm text-clay-500 sm:col-span-2">
          <CircleAlert play={Boolean(error)} className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-paddy-800 px-7 text-[0.92rem] font-semibold text-rice-50 transition-colors hover:bg-paddy-900"
        >
          <Send ref={sendRef} className="h-[18px] w-[18px] text-husk-400" /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={(e) => sendEmail(e.currentTarget.form)}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.92rem] font-semibold text-paddy-800 ring-1 ring-paddy-800/25 transition-colors hover:bg-paddy-800 hover:text-rice-50"
        >
          <Mail ref={mailRef} className="h-[18px] w-[18px]" /> Send by email
        </button>
      </div>
      <p className="text-[0.8rem] text-muted sm:col-span-2">
        Your message opens in WhatsApp or your email app, ready to send. Nothing is stored on this website.
      </p>
    </form>
  );
}
