import Image from "next/image";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { LaceDivider } from "@/components/ui/LaceDivider";

export function OpeningQuoteSection() {
  return (
    <BotanicalSection variant="velvet" topFade bottomLace className="py-14 text-center">
      {/* Subtle dark emerald flora corners matching burgundy-vintage palette */}
      <Image
        src="/assets/ref/owlink/7eb65bf0-d8d5-11f1-b610-6fa5a6b0bfa3.png"
        alt=""
        width={120}
        height={104}
        aria-hidden="true"
        className="animate-sway-left pointer-events-none absolute top-4 -left-4 w-24 opacity-45"
      />
      <Image
        src="/assets/ref/owlink/7e77f360-d8d5-11f1-b610-6fa5a6b0bfa3.png"
        alt=""
        width={110}
        height={120}
        aria-hidden="true"
        className="animate-sway-right pointer-events-none absolute -right-4 bottom-8 w-24 opacity-40"
      />

      <div className="relative z-10 mx-auto">
        <LaceDivider variant="filigree" className="mb-6" />

        <blockquote className="font-instrument text-[1.22rem] italic leading-[1.68] text-[#F6EEDC]">
          &ldquo;{INVITATION_DATA.quote.text}&rdquo;
        </blockquote>

        <p className="font-cormorant mt-5 text-xs font-semibold tracking-[0.26em] uppercase text-[#DFC896]">
          {INVITATION_DATA.quote.source}
        </p>
      </div>
    </BotanicalSection>
  );
}
