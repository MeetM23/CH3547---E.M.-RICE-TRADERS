import Image from "next/image";
import scarecrowImg from "@/../public/images/404-scarecrow.webp";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="paper">
      <div className="container-page flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <div className="relative h-60 w-60 overflow-hidden rounded-[28px] shadow-[0_24px_48px_-24px_rgba(15,33,22,0.4)] ring-1 ring-line sm:h-72 sm:w-72">
          <Image
            src={scarecrowImg}
            alt="A lone scarecrow standing on an earthen bund in an empty harvested paddy field at dusk"
            fill
            placeholder="blur"
            sizes="288px"
            className="object-cover"
          />
          <div className="grain-overlay absolute inset-0" aria-hidden />
        </div>
        <h1 className="mt-9 text-[clamp(2.2rem,5vw,3.8rem)] leading-tight text-paddy-900">
          This page has gone against the grain
        </h1>
        <p className="mt-4 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
        <Button href="/" className="mt-9">
          Back to home
        </Button>
      </div>
    </section>
  );
}
