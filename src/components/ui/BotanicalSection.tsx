import type { ReactNode } from "react";
import { LaceDivider } from "@/components/ui/LaceDivider";

type SectionVariant = "velvet" | "ivory" | "pine";

interface BotanicalSectionProps {
  id?: string;
  variant?: SectionVariant;
  topFade?: boolean;
  bottomFade?: boolean;
  topLace?: boolean;
  bottomLace?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<SectionVariant, string> = {
  velvet: "bv-velvet text-[#F6EEDC]",
  ivory: "bv-paper text-[#17271D]",
  pine: "bv-velvet-deep text-[#F6EEDC]",
};

export function BotanicalSection({
  id,
  variant = "velvet",
  topFade = false,
  bottomFade = false,
  topLace = false,
  bottomLace = false,
  className = "",
  children,
}: BotanicalSectionProps) {
  return (
    <section id={id} className={`relative overflow-hidden ${VARIANT_CLASSES[variant]}`}>
      {topFade ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-gradient-to-b from-[#08130D] via-[#08130D]/55 to-transparent"
        />
      ) : null}
      {topLace ? <LaceDivider position="top" /> : null}
      <div className={`relative z-10 mx-auto w-full max-w-[430px] px-6 py-16 ${className}`}>
        {children}
      </div>
      {bottomFade ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#08120D] via-[#08120D]/60 to-transparent"
        />
      ) : null}
      {bottomLace ? <LaceDivider position="bottom" /> : null}
    </section>
  );
}
