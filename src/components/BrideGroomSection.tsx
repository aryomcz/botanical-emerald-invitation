"use client";

import Image from "next/image";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { OvalLacePortrait } from "@/components/ui/OvalLacePortrait";
import { LaceDivider } from "@/components/ui/LaceDivider";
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
    <BotanicalSection id="mempelai" variant="ivory" bottomLace className="py-16">
      {/* Hanging botanical amaranthus framing top corners */}
      <Image
        src="/assets/ref/katsudoto/Orn-20.png"
        alt=""
        width={130}
        height={196}
        aria-hidden="true"
        className="animate-goyang pointer-events-none absolute -top-3 -left-6 w-24 opacity-70"
      />
      <Image
        src="/assets/ref/katsudoto/Orn-20.png"
        alt=""
        width={130}
        height={196}
        aria-hidden="true"
        className="animate-goyang pointer-events-none absolute -top-3 -right-6 w-24 -scale-x-100 opacity-70"
      />

      <div className="relative z-10 text-center">
        <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#6D5A35]">
          Wedding Invitation
        </p>
        <h2 className="section-heading mt-1 text-[#17271D]">Bride &amp; Groom</h2>
        <p className="body-copy mx-auto mt-3 max-w-[36ch] text-[#465747]">
          Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Anda pada hari bahagia putra-putri kami.
        </p>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center gap-9">
        {/* Bride */}
        <article className="relative flex w-full flex-col items-center text-center">
          <div className="relative w-full max-w-[280px]">
            <OvalLacePortrait
              src="/photos/bride.webp"
              alt={`Potret ${couple.brideFull}`}
              variant="lace"
              sizes="280px"
              onClick={() => openLightbox(COUPLE_PORTRAIT_SLIDES, 0)}
            />
            <Image
              src="/assets/ref/katsudoto/Orn-14.png"
              alt=""
              width={110}
              height={110}
              aria-hidden="true"
              className="animate-sway-right pointer-events-none absolute -right-4 -bottom-4 w-24 drop-shadow-[0_8px_14px_rgba(8,18,13,0.3)]"
            />
          </div>

          <span className="font-boheme mt-4 text-[2.3rem] leading-none text-[#785A26]">
            The Bride
          </span>
          <h3 className="font-instrument mt-1 text-[1.75rem] leading-tight text-[#17271D]">
            {couple.brideFull}
          </h3>
          <p className="meta-copy mt-1.5 max-w-[32ch] text-[#465747]">{couple.brideParents}</p>
        </article>

        {/* Calligraphic Ampersand Divider */}
        <div className="flex w-full items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8A96A]/70" />
          <span aria-hidden="true" className="font-exmouth text-[3.4rem] leading-none text-[#8E6F36]">
            &amp;
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8A96A]/70" />
        </div>

        {/* Groom */}
        <article className="relative flex w-full flex-col items-center text-center">
          <div className="relative w-full max-w-[280px]">
            <OvalLacePortrait
              src="/photos/groom.webp"
              alt={`Potret ${couple.groomFull}`}
              variant="lace"
              sizes="280px"
              onClick={() => openLightbox(COUPLE_PORTRAIT_SLIDES, 1)}
            />
            <Image
              src="/assets/ref/owlink/7dc82b60-d8d5-11f1-b610-6fa5a6b0bfa3.png"
              alt=""
              width={70}
              height={258}
              aria-hidden="true"
              className="animate-sway-left pointer-events-none absolute -bottom-4 -left-4 w-12 drop-shadow-[0_8px_14px_rgba(8,18,13,0.35)]"
            />
          </div>

          <span className="font-boheme mt-4 text-[2.3rem] leading-none text-[#785A26]">
            The Groom
          </span>
          <h3 className="font-instrument mt-1 text-[1.75rem] leading-tight text-[#17271D]">
            {couple.groomFull}
          </h3>
          <p className="meta-copy mt-1.5 max-w-[32ch] text-[#465747]">{couple.groomParents}</p>
        </article>
      </div>

      <LaceDivider variant="filigree" className="mt-10 mb-0" />
    </BotanicalSection>
  );
}
