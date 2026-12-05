"use client";

import Image from "next/image";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { OvalLacePortrait } from "@/components/ui/OvalLacePortrait";
import { LaceDivider } from "@/components/ui/LaceDivider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { usePhotoLightbox } from "@/components/PhotoLightboxProvider";

const COUPLE_PORTRAIT_SLIDES: LightboxSlide[] = [
  {
    src: "/photos/bride.webp",
    alt: `Potret ${INVITATION_DATA.couple.brideFull}`,
    title: `The Bride · ${INVITATION_DATA.couple.brideFull}`,
    description: INVITATION_DATA.couple.brideParents,
  },
  {
    src: "/photos/groom.webp",
    alt: `Potret ${INVITATION_DATA.couple.groomFull}`,
    title: `The Groom · ${INVITATION_DATA.couple.groomFull}`,
    description: INVITATION_DATA.couple.groomParents,
  },
];

export function BrideGroomSection() {
  const { couple } = INVITATION_DATA;
  const { openLightbox } = usePhotoLightbox();

  return (
    <BotanicalSection id="mempelai" variant="ivory" bottomLace className="py-16 pb-24">
      {/* Top-Left Botanical Corner: Hanging Amaranthus + Cascading White Orchids */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-3 -left-5 z-[2] w-28">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.85} distance={22}>
          <div className="relative">
            <Image
              src="/assets/florals/amaranthus-hanging-green.webp"
              alt=""
              width={564}
              height={848}
              sizes="96px"
              className="animate-goyang h-auto w-24 opacity-80"
            />
            <div className="absolute top-1 left-4 w-20 -scale-x-100">
              <Image
                src="/assets/florals/orchid-cascade-white.webp"
                alt=""
                width={512}
                height={636}
                sizes="80px"
                className="animate-goyang h-auto w-full opacity-90 drop-shadow-[0_6px_12px_rgba(23,39,29,0.16)]"
              />
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Top-Right Botanical Corner: Mirrored Amaranthus + Cascading White Orchids */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-3 -right-5 z-[2] w-28">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.85} distance={22}>
          <div className="relative">
            <div className="ml-auto w-24 -scale-x-100">
              <Image
                src="/assets/florals/amaranthus-hanging-green.webp"
                alt=""
                width={564}
                height={848}
                sizes="96px"
                className="animate-goyang h-auto w-full opacity-80"
              />
            </div>
            <Image
              src="/assets/florals/orchid-cascade-white.webp"
              alt=""
              width={512}
              height={636}
              sizes="80px"
              className="animate-goyang absolute top-1 right-4 h-auto w-20 opacity-90 drop-shadow-[0_6px_12px_rgba(23,39,29,0.16)]"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Left Botanical Corner: Calla Lilies + Ivory Dahlia Cluster */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1 -left-6 z-[2] w-40">
        <MotionReveal preset="fade-up" delay={0.08} duration={0.85} distance={24}>
          <div className="relative">
            <div className="w-24 rotate-[8deg]">
              <Image
                src="/assets/florals/calla-leaf-bouquet.webp"
                alt=""
                width={364}
                height={676}
                sizes="96px"
                className="animate-sway-left h-auto w-full opacity-90 drop-shadow-[0_8px_14px_rgba(23,39,29,0.18)]"
              />
            </div>
            <Image
              src="/assets/florals/dahlia-cluster-ivory.webp"
              alt=""
              width={696}
              height={328}
              sizes="144px"
              className="absolute -bottom-2 -left-2 h-auto w-36 opacity-95 drop-shadow-[0_6px_12px_rgba(23,39,29,0.16)]"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Right Botanical Corner: Mirrored Calla Lilies + Ivory Dahlia Cluster */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-1 z-[2] w-40">
        <MotionReveal preset="fade-up" delay={0.08} duration={0.85} distance={24}>
          <div className="relative">
            <div className="ml-auto w-24 -scale-x-100 -rotate-[8deg]">
              <Image
                src="/assets/florals/calla-leaf-bouquet.webp"
                alt=""
                width={364}
                height={676}
                sizes="96px"
                className="animate-sway-right h-auto w-full opacity-90 drop-shadow-[0_8px_14px_rgba(23,39,29,0.18)]"
              />
            </div>
            <div className="absolute -right-2 -bottom-2 w-36 -scale-x-100">
              <Image
                src="/assets/florals/dahlia-cluster-ivory.webp"
                alt=""
                width={696}
                height={328}
                sizes="144px"
                className="h-auto w-full opacity-95 drop-shadow-[0_6px_12px_rgba(23,39,29,0.16)]"
              />
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Section Heading */}
      <div className="relative z-10 text-center">
        <MotionReveal preset="fade-up" delay={0.06} duration={0.8} distance={20}>
          <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#6D5A35]">
            Wedding Invitation
          </p>
          <h2 className="section-heading mt-1 text-[#17271D]">Bride &amp; Groom</h2>
          <p className="body-copy mx-auto mt-3 max-w-[36ch] text-[#465747]">
            Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Anda pada hari bahagia putra-putri kami.
          </p>
        </MotionReveal>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center gap-9">
        {/* Bride */}
        <article className="relative flex w-full flex-col items-center text-center">
          <div className="relative w-full max-w-[300px]">
            <MotionReveal preset="fade-up" delay={0.1} duration={0.85} distance={24}>
              <OvalLacePortrait
                src="/photos/bride.webp"
                alt={`Potret ${couple.brideFull}`}
                sizes="300px"
                onClick={() => openLightbox(COUPLE_PORTRAIT_SLIDES, 0)}
              />
            </MotionReveal>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 bottom-4 z-10 w-24"
            >
              <MotionReveal preset="fade-right" delay={0.24} duration={0.75} distance={18}>
                <Image
                  src="/assets/florals/orchid-cluster-ivory.webp"
                  alt=""
                  width={360}
                  height={360}
                  sizes="96px"
                  className="animate-sway-right h-auto w-full drop-shadow-[0_8px_14px_rgba(8,18,13,0.3)]"
                />
              </MotionReveal>
            </div>
          </div>

          <MotionReveal preset="fade-up" delay={0.18} duration={0.75} distance={16} className="flex flex-col items-center">
            <span className="font-boheme mt-4 text-[2.3rem] leading-none text-[#785A26]">
              The Bride
            </span>
            <h3 className="font-instrument mt-1 text-[1.75rem] leading-tight text-[#17271D]">
              {couple.brideFull}
            </h3>
            <p className="meta-copy mt-1.5 max-w-[32ch] text-[#465747]">{couple.brideParents}</p>
          </MotionReveal>
        </article>

        {/* Calligraphic Ampersand Divider */}
        <MotionReveal preset="fade" delay={0.08} duration={0.7} className="w-full">
          <div className="flex w-full items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8A96A]/70" />
            <span aria-hidden="true" className="font-exmouth text-[3.4rem] leading-none text-[#8E6F36]">
              &amp;
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8A96A]/70" />
          </div>
        </MotionReveal>

        {/* Groom */}
        <article className="relative flex w-full flex-col items-center text-center">
          <div className="relative w-full max-w-[300px]">
            <MotionReveal preset="fade-up" delay={0.1} duration={0.85} distance={24}>
              <OvalLacePortrait
                src="/photos/groom.webp"
                alt={`Potret ${couple.groomFull}`}
                sizes="300px"
                onClick={() => openLightbox(COUPLE_PORTRAIT_SLIDES, 1)}
              />
            </MotionReveal>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 -left-2 z-10 w-24"
            >
              <MotionReveal preset="fade-left" delay={0.24} duration={0.75} distance={18}>
                <div className="-scale-x-100">
                  <Image
                    src="/assets/florals/orchid-cluster-ivory.webp"
                    alt=""
                    width={360}
                    height={360}
                    sizes="96px"
                    className="animate-sway-left h-auto w-full drop-shadow-[0_8px_14px_rgba(8,18,13,0.3)]"
                  />
                </div>
              </MotionReveal>
            </div>
          </div>

          <MotionReveal preset="fade-up" delay={0.18} duration={0.75} distance={16} className="flex flex-col items-center">
            <span className="font-boheme mt-4 text-[2.3rem] leading-none text-[#785A26]">
              The Groom
            </span>
            <h3 className="font-instrument mt-1 text-[1.75rem] leading-tight text-[#17271D]">
              {couple.groomFull}
            </h3>
            <p className="meta-copy mt-1.5 max-w-[32ch] text-[#465747]">{couple.groomParents}</p>
          </MotionReveal>
        </article>
      </div>

      <div className="relative z-10 text-center">
        <MotionReveal preset="fade-up" delay={0.08} duration={0.7} distance={14}>
          <LaceDivider variant="filigree" tone="dark" className="mt-10 mb-3" />
          <p className="font-cormorant mx-auto max-w-[30ch] text-[0.95rem] italic leading-relaxed text-[#465747]">
            Sebuah perjalanan yang tumbuh perlahan dari musim ke musim...
          </p>
        </MotionReveal>
      </div>
    </BotanicalSection>
  );
}
