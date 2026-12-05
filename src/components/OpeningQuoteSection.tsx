import Image from "next/image";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { LaceDivider } from "@/components/ui/LaceDivider";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function OpeningQuoteSection() {
  return (
    <BotanicalSection variant="velvet" topFade bottomLace className="py-14 pb-16 text-center">
      {/* Subtle dark emerald flora corners */}
      <div className="pointer-events-none absolute top-4 -left-4 w-24">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.8} distance={18}>
          <Image
            src="/assets/florals/peony-cluster-emerald.webp"
            alt=""
            width={120}
            height={104}
            aria-hidden="true"
            className="animate-sway-left h-auto w-full opacity-45"
          />
        </MotionReveal>
      </div>
      <div className="pointer-events-none absolute -right-4 bottom-8 w-24">
        <MotionReveal preset="fade-up" delay={0.08} duration={0.8} distance={18}>
          <Image
            src="/assets/florals/rose-bud-emerald.webp"
            alt=""
            width={110}
            height={120}
            aria-hidden="true"
            className="animate-sway-right h-auto w-full opacity-40"
          />
        </MotionReveal>
      </div>

      <div className="relative z-10 mx-auto">
        <MotionReveal preset="fade" delay={0.06} duration={0.7}>
          <LaceDivider variant="filigree" className="mb-6" />
        </MotionReveal>

        <MotionReveal preset="fade-up" delay={0.14} duration={0.85} distance={18}>
          <blockquote className="font-instrument text-[1.22rem] italic leading-[1.68] text-[#F6EEDC]">
            &ldquo;{INVITATION_DATA.quote.text}&rdquo;
          </blockquote>
        </MotionReveal>

        <MotionReveal preset="fade-up" delay={0.24} duration={0.75} distance={14}>
          <p className="font-cormorant mt-5 text-[0.8125rem] font-semibold tracking-[0.26em] uppercase text-[#DFC896]">
            {INVITATION_DATA.quote.source}
          </p>
        </MotionReveal>

        <MotionReveal preset="fade" delay={0.3} duration={0.75}>
          <div className="mt-7 flex flex-col items-center gap-3">
            <span aria-hidden="true" className="h-8 w-px bg-gradient-to-b from-[#C8A96A]/65 to-transparent" />
            <p className="font-cormorant max-w-[30ch] text-[0.95rem] italic leading-relaxed text-[#B9C4B0]">
              Dari teduh doa itu, dua langkah dipertemukan dalam satu ikatan...
            </p>
          </div>
        </MotionReveal>
      </div>
    </BotanicalSection>
  );
}
