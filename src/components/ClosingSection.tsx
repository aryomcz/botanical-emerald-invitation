"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { LaceDivider } from "@/components/ui/LaceDivider";
import { MotionReveal } from "@/components/ui/MotionReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ClosingSectionProps {
  guestName: string;
}

export function ClosingSection({ guestName }: ClosingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const canopyLeftRef = useRef<HTMLDivElement>(null);
  const canopyRightRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sanctuaryRef = useRef<HTMLDivElement>(null);
  const hedgesRef = useRef<HTMLDivElement>(null);
  const floraLeftRef = useRef<HTMLDivElement>(null);
  const floraRightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !sectionRef.current) return;

      const trigger = {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 0.55,
        refreshPriority: 0,
        invalidateOnRefresh: true,
      };

      const layers: Array<[HTMLDivElement | null, gsap.TweenVars, gsap.TweenVars]> = [
        [skyRef.current, { y: -64, scale: 1.07 }, { y: 0, scale: 1 }],
        [canopyLeftRef.current, { y: -36, x: -12 }, { y: 0, x: 0 }],
        [canopyRightRef.current, { y: -36, x: 12 }, { y: 0, x: 0 }],
        [contentRef.current, { y: 22 }, { y: 0 }],
        [sanctuaryRef.current, { y: 52, scale: 0.97 }, { y: 0, scale: 1 }],
        [hedgesRef.current, { y: 78 }, { y: 0 }],
        [floraLeftRef.current, { y: 104, x: -14 }, { y: 0, x: 0 }],
        [floraRightRef.current, { y: 104, x: 14 }, { y: 0, x: 0 }],
      ];

      for (const [el, fromVars, toVars] of layers) {
        if (el) {
          gsap.fromTo(el, fromVars, { ...toVars, ease: "none", scrollTrigger: trigger });
        }
      }
    },
    { scope: sectionRef }
  );

  function handleScrollTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Penutup undangan pernikahan Nadia dan Arga"
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#07120C] pt-18 text-center text-[#F6EEDC]"
    >
      {/* Twilight Misty Sky Backdrop matching Hero */}
      <div
        ref={skyRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 -inset-x-4 z-0 will-change-transform"
      >
        <Image
          src="/assets/parallax/hero-sky-valley.webp"
          alt=""
          fill
          sizes="430px"
          className="object-cover object-top brightness-[0.52] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08120D] via-[#091811]/72 to-[#07120C]/92" />
      </div>

      {/* Top Entrance Twilight Blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-20 bg-gradient-to-b from-[#07120C] via-[#07120C]/60 to-transparent"
      />

      {/* Top Hanging Botanical Canopy */}
      <div
        ref={canopyLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-8 z-[3] w-[38%] will-change-transform"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
        }}
      >
        <MotionReveal preset="fade-down" delay={0.05} duration={0.85} distance={20}>
          <Image
            src="/assets/parallax/hero-canopy-left.webp"
            alt=""
            width={520}
            height={713}
            sizes="180px"
            className="animate-goyang h-auto w-full opacity-80 drop-shadow-[0_10px_18px_rgba(4,10,7,0.5)]"
          />
        </MotionReveal>
      </div>

      <div
        ref={canopyRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-8 z-[3] w-[38%] will-change-transform"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
        }}
      >
        <MotionReveal preset="fade-down" delay={0.05} duration={0.85} distance={20}>
          <Image
            src="/assets/parallax/hero-canopy-right.webp"
            alt=""
            width={497}
            height={768}
            sizes="180px"
            className="animate-goyang h-auto w-full opacity-80 drop-shadow-[0_10px_18px_rgba(4,10,7,0.5)]"
          />
        </MotionReveal>
      </div>

      {/* Upper & Middle Reading Clearing */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full flex-col items-center px-7 will-change-transform"
      >
        <MotionReveal preset="fade-up" delay={0.06} duration={0.75} distance={16}>
          <div className="mx-auto mb-5 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-[#C8A96A]/60 bg-[#0D2016]/75 shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-[#DFC896]/25">
            <span
              aria-hidden="true"
              className="font-exmouth pt-1 pr-1 text-[1.9rem] leading-[0.96] text-[#DFC896]"
            >
              N &amp;
              <br />
              A
            </span>
          </div>
        </MotionReveal>

        <MotionReveal preset="fade-up" delay={0.12} duration={0.8} distance={18}>
          <p className="font-cormorant text-[0.8125rem] font-semibold tracking-[0.28em] uppercase text-[#C8A96A]">
            Warmest Regards
          </p>
          <h2 className="section-heading mt-1 text-[#F6EEDC]">Terima Kasih</h2>
          <p className="body-copy mx-auto mt-3.5 max-w-[32ch] text-[#F6EEDC]/92">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila{" "}
            <span className="font-instrument text-lg italic text-[#DFC896]">{guestName}</span>{" "}
            berkenan hadir untuk memberikan doa restu pada hari bahagia kami.
          </p>
        </MotionReveal>

        <MotionReveal preset="fade-up" delay={0.2} duration={0.8} distance={18} className="w-full">
          <LaceDivider variant="filigree" className="my-5" />

          <p className="font-exmouth text-[3.4rem] leading-none text-[#F6EEDC] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]">
            {INVITATION_DATA.couple.brideShort}
            <span className="font-instrument mx-2 text-2xl italic text-[#DFC896]">&amp;</span>
            {INVITATION_DATA.couple.groomShort}
          </p>

          <p className="font-cormorant mt-3 text-[0.8125rem] font-semibold tracking-[0.22em] uppercase text-[#DFC896]">
            {INVITATION_DATA.dateDisplay}
          </p>
          <p className="font-eb mt-1 text-[0.875rem] text-[#DCE6D5]/90">
            {INVITATION_DATA.venueShort}
          </p>
        </MotionReveal>

        <MotionReveal preset="fade-up" delay={0.28} duration={0.75} distance={14}>
          <button
            type="button"
            onClick={handleScrollTop}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C8A96A]/60 bg-[#0E2218]/85 px-5 py-2 font-cormorant text-xs font-semibold tracking-[0.2em] uppercase text-[#DFC896] shadow-[0_8px_20px_rgba(0,0,0,0.4)] backdrop-blur-xs transition-[transform,background-color,border-color] duration-200 hover:border-[#DFC896] hover:bg-[#163324] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke Atas</span>
          </button>
        </MotionReveal>
      </div>

      {/* Dedicated Lower Twilight Conservatory Diorama Stage */}
      <div aria-hidden="true" className="pointer-events-none relative mt-12 h-[280px] w-full">
        {/* Candlelit Botanical Conservatory */}
        <div
          ref={sanctuaryRef}
          className="absolute -inset-x-5 bottom-2 z-[4] will-change-transform"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 28%, black 100%)",
          }}
        >
          <MotionReveal preset="fade" delay={0.12} duration={0.9}>
            <Image
              src="/assets/parallax/hero-sanctuary-mid.webp"
              alt=""
              width={1000}
              height={747}
              sizes="460px"
              className="h-auto w-full object-contain opacity-88 drop-shadow-[0_12px_28px_rgba(4,10,7,0.65)]"
            />
          </MotionReveal>
        </div>

        {/* Emerald Garden Hedges */}
        <div
          ref={hedgesRef}
          className="absolute -inset-x-6 -bottom-6 z-[5] will-change-transform"
        >
          <MotionReveal preset="fade" delay={0.2} duration={0.85}>
            <Image
              src="/assets/parallax/hero-emerald-hedges.webp"
              alt=""
              width={1080}
              height={503}
              sizes="480px"
              className="h-auto w-full object-cover"
            />
          </MotionReveal>
        </div>

        {/* Foreground Calla Lilies & Ivory Roses (synced delay) */}
        <div
          ref={floraLeftRef}
          className="absolute -bottom-10 -left-4 z-[6] w-[48%] will-change-transform"
        >
          <MotionReveal preset="fade" delay={0.26} duration={0.85}>
            <Image
              src="/assets/parallax/hero-flora-left.webp"
              alt=""
              width={620}
              height={615}
              sizes="220px"
              className="animate-sway-left h-auto w-full drop-shadow-[0_12px_22px_rgba(4,10,7,0.65)]"
            />
          </MotionReveal>
        </div>

        <div
          ref={floraRightRef}
          className="absolute -right-4 -bottom-10 z-[6] w-[48%] will-change-transform"
        >
          <MotionReveal preset="fade" delay={0.26} duration={0.85}>
            <Image
              src="/assets/parallax/hero-flora-right.webp"
              alt=""
              width={620}
              height={607}
              sizes="220px"
              className="animate-sway-right h-auto w-full drop-shadow-[0_12px_22px_rgba(4,10,7,0.65)]"
            />
          </MotionReveal>
        </div>

        {/* Bottom Floor Vignette */}
        <div className="absolute inset-x-0 bottom-0 z-[7] h-10 bg-gradient-to-t from-[#060E09] to-transparent" />
      </div>
    </section>
  );
}
