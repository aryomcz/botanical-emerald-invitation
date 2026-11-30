import type { ReactNode } from "react";
import { LaceDivider } from "@/components/ui/LaceDivider";

type SectionVariant = "velvet" | "ivory" | "pine";

interface BotanicalSectionProps {
  id?: string;
  variant?: SectionVariant;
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
  topLace = false,
  bottomLace = false,
  className = "",
  children,
}: BotanicalSectionProps) {
  return (
    <section id={id} className={`relative overflow-hidden ${VARIANT_CLASSES[variant]}`}>
      {topLace ? <LaceDivider position="top" /> : null}
      <div className={`relative z-10 mx-auto w-full max-w-[430px] px-6 py-16 ${className}`}>
        {children}
      </div>
      {bottomLace ? <LaceDivider position="bottom" /> : null}
    </section>
  );
}
