"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { OvalLacePortrait } from "@/components/ui/OvalLacePortrait";
import { usePhotoLightbox } from "@/components/PhotoLightboxProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_SLIDES: LightboxSlide[] = [
  {
    src: "/photos/couple-hero.webp",
    alt: "Potret Nadia dan Arga di taman botani berkabut",
    title: INVITATION_DATA.couple.shortNames,
    description: `${INVITATION_DATA.dateDisplay} · ${INVITATION_DATA.venueShort}`,
  },
];

export function ParallaxHero() {
  const { openLightbox } = usePhotoLightbox();
  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const mistLayerRef = useRef<HTMLDivElement>(null);
  const focalLayerRef = useRef<HTMLDivElement>(null);
  const floraLeftRef = useRef<HTMLDivElement>(null);
  const floraRightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !heroRef.current) return;

      const trigger = {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.65,
      };

      const layers: Array<[HTMLDivElement | null, gsap.TweenVars]> = [
        [bgLayerRef.current, { yPercent: 18 }],
        [mistLayerRef.current, { yPercent: 26 }],
        [focalLayerRef.current, { yPercent: 8 }],
        [floraLeftRef.current, { yPercent: -18, xPercent: -5 }],
        [floraRightRef.current, { yPercent: -22, xPercent: 5 }],
      ];
      for (const [el, vars] of layers) {
        if (el) gsap.to(el, { ...vars, ease: "none", scrollTrigger: trigger });
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Pembuka undangan pernikahan Nadia dan Arga"
      className="bv-velvet relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 pt-16 pb-24 text-center"
    >
      {/* Layer 0: Misty Painted Valley + Pine Backdrop (slowest parallax) */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 will-change-transform"
      >
        <Image
          src="/assets/parallax/hero-misty-mountains.webp"
          alt=""
          fill
          priority
          sizes="430px"
          className="object-cover object-center opacity-55"
        />
        <Image
          src="/assets/ref/katsudoto/bg-cv.png"
          alt=""
          fill
          sizes="430px"
          className="object-cover object-top opacity-45 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07110C]/70 via-[#0E1F16]/45 to-[#0B1912]" />
      </div>

      {/* Top Hanging Botanical Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 -left-4 z-15 w-28 opacity-85"
      >
        <Image
          src="/assets/ref/katsudoto/Orn-16.png"
          alt=""
          width={409}
          height={656}
          className="animate-sway-left h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-3 z-15 w-28 opacity-90"
      >
        <Image
          src="/assets/ref/katsudoto/Orn-12.png"
          alt=""
          width={512}
          height={636}
          className="animate-sway-right h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Layer 1: Atmospheric Mist Veil */}
      <div
        ref={mistLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%] bg-gradient-to-t from-[#0B1912] via-[#0B1912]/72 to-transparent will-change-transform"
      />

      {/* Layer 2: Baroque Gold Medallion + Calligraphic Titles */}
      <div
        ref={focalLayerRef}
        className="relative z-10 mx-auto flex w-full flex-col items-center will-change-transform"
      >
        <p className="font-cormorant text-[11px] tracking-[0.34em] uppercase text-[#C8A96A]">
          The Wedding Of
        </p>

        <OvalLacePortrait
          src="/photos/couple-hero.webp"
          alt="Potret Nadia dan Arga di taman botani berkabut"
          variant="baroque"
          priority
          sizes="260px"
          className="mt-4 max-w-[245px]"
          onClick={() => openLightbox(HERO_SLIDES, 0)}
        />

        <h1 className="font-exmouth mt-5 text-[3.4rem] leading-[0.9] text-[#F6EEDC] drop-shadow-[0_6px_18px_rgba(0,0,0,0.7)]">
          {INVITATION_DATA.couple.brideShort}
          <span className="font-instrument mx-2 text-3xl italic text-[#C8A96A]">&amp;</span>
          {INVITATION_DATA.couple.groomShort}
        </h1>

        <p className="font-cormorant mt-3 text-xs font-semibold tracking-[0.26em] uppercase text-[#DFC896]">
          {INVITATION_DATA.dateDisplay}
        </p>
        <p className="font-eb mt-1 text-[0.92rem] text-[#B9C4B0]">
          {INVITATION_DATA.venueShort}
        </p>
      </div>

      {/* Layer 3: Foreground Botanical Occlusion (outer GSAP parallax + inner CSS sway) */}
      <div
        ref={floraLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 z-20 w-44 will-change-transform"
      >
        <Image
          src="/assets/ref/katsudoto/Orn-10.png"
          alt=""
          width={408}
          height={517}
          className="animate-sway-left h-auto w-full drop-shadow-[0_16px_28px_rgba(4,10,7,0.65)]"
        />
      </div>

      <div
        ref={floraRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-8 z-20 w-44 will-change-transform"
      >
        <Image
          src="/assets/ref/katsudoto/Orn-11.png"
          alt=""
          width={497}
          height={519}
          className="animate-sway-right h-auto w-full drop-shadow-[0_16px_28px_rgba(4,10,7,0.65)]"
        />
      </div>

      {/* Bottom dark calla lily silhouette bridging center edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 z-20 w-24 -translate-x-1/2 opacity-90"
      >
        <Image
          src="/assets/ref/katsudoto/Orn-15.png"
          alt=""
          width={388}
          height={492}
          className="animate-sway-center h-auto w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
        />
      </div>
    </section>
  );
}
