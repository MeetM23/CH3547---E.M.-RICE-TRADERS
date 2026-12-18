import { LoopIcon } from "@/components/ui/LoopIcon";
import { whatsappLink } from "@/constants/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello EM Rice Traders, I would like to enquire about rice.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EM Rice Traders on WhatsApp"
      className="fixed right-5 bottom-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-paddy-800 text-husk-400 shadow-[0_12px_30px_-10px_rgba(15,33,22,0.6)] ring-1 ring-husk-500/30 transition-transform duration-300 hover:-translate-y-0.5 sm:right-7 sm:bottom-7"
    >
      <LoopIcon name="whatsapp" intervalMs={6000} className="h-6 w-6" />
    </a>
  );
}
