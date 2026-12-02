"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { MotionReveal } from "@/components/ui/MotionReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ParallaxHeroProps {
  ready?: boolean;
}

export function ParallaxHero({ ready = true }: ParallaxHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const sanctuaryRef = useRef<HTMLDivElement>(null);
  const treeLeftRef = useRef<HTMLDivElement>(null);
  const treeRightRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hedgesRef = useRef<HTMLDivElement>(null);
  const canopyLeftRef = useRef<HTMLDivElement>(null);
  const canopyRightRef = useRef<HTMLDivElement>(null);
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
        scrub: 0.55,
        invalidateOnRefresh: true,
      };

      const layers: Array<[HTMLDivElement | null, gsap.TweenVars]> = [
        [skyRef.current, { y: 175, scale: 1.05 }],
        [mistRef.current, { y: 132 }],
        [sanctuaryRef.current, { y: 88 }],
        [treeLeftRef.current, { y: 52, x: -10 }],
        [treeRightRef.current, { y: 58, x: 10 }],
        [titleRef.current, { y: 36 }],
        [hedgesRef.current, { y: -14 }],
        [canopyLeftRef.current, { y: -40, x: -8 }],
        [canopyRightRef.current, { y: -44, x: 8 }],
        [floraLeftRef.current, { y: -50, x: -12 }],
        [floraRightRef.current, { y: -54, x: 12 }],
      ];

      for (const [el, vars] of layers) {
        if (el) {
          gsap.fromTo(el, { x: 0, y: 0 }, { ...vars, ease: "none", scrollTrigger: trigger });
        }
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Pembuka undangan pernikahan Nadia dan Arga"
      className="relative flex h-dvh min-h-[760px] w-full flex-col items-center justify-start overflow-hidden bg-[#08130D] text-center"
    >
      {/* Plane 0: Far Misty Emerald Valley & Sky Clearing */}
      <div
        ref={skyRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -bottom-24 -inset-x-4 z-0 will-change-transform"
      >
        <MotionReveal
          active={ready}
          observeViewport={false}
          preset="zoom-settle"
          delay={0}
          duration={1.1}
          className="relative h-full w-full"
        >
          <Image
            src="/assets/parallax/hero-sky-valley.webp"
            alt=""
            fill
            preload
            sizes="430px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08130D]/40 via-transparent to-[#08130D]/80" />
        </MotionReveal>
      </div>

      {/* Plane 1: Atmospheric Celadon Mist Veil */}
      <div
        ref={mistRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[28%] z-[2] h-[40%] will-change-transform"
      >
        <MotionReveal
          active={ready}
          observeViewport={false}
          preset="fade"
          delay={0.14}
          duration={1.0}
          className="h-full w-full"
        >
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_50%_45%,rgba(168,196,178,0.18)_0%,rgba(168,196,178,0.06)_50%,transparent_80%)]" />
        </MotionReveal>
      </div>

      {/* Plane 2: Midground Botanical Conservatory & Garden Terrace */}
      <div
        ref={sanctuaryRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 bottom-[12%] z-[4] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.2} duration={0.95} distance={32}>
          <Image
            src="/assets/parallax/hero-sanctuary-mid.webp"
            alt=""
            width={1000}
            height={747}
            loading="eager"
            sizes="480px"
            className="h-auto w-full object-contain drop-shadow-[0_14px_32px_rgba(4,10,7,0.45)]"
          />
        </MotionReveal>
      </div>

      {/* Plane 3: Tall Framing Left & Right Emerald Trees */}
      <div
        ref={treeLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[14%] -left-[16%] z-[6] w-[66%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-left" delay={0.34} duration={0.95} distance={34}>
          <Image
            src="/assets/parallax/hero-tree-left.webp"
            alt=""
            width={700}
            height={1222}
            loading="eager"
            sizes="280px"
            className="animate-sway-left h-auto w-full drop-shadow-[8px_12px_24px_rgba(4,10,7,0.55)]"
          />
        </MotionReveal>
      </div>

      <div
        ref={treeRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] -right-[14%] z-[6] w-[62%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-right" delay={0.4} duration={0.95} distance={34}>
          <Image
            src="/assets/parallax/hero-tree-right.webp"
            alt=""
            width={518}
            height={1307}
            loading="eager"
            sizes="280px"
            className="animate-sway-right h-auto w-full drop-shadow-[-8px_12px_24px_rgba(4,10,7,0.55)]"
          />
        </MotionReveal>
      </div>

      {/* Plane 4: Calligraphic Typography in Open Sky Clearing */}
      <div
        ref={titleRef}
        className="relative z-[10] flex flex-col items-center px-6 pt-24 sm:pt-28 will-change-transform"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-24 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(10,24,17,0.34)_0%,rgba(10,24,17,0.12)_48%,transparent_72%)]"
        />

        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.6} duration={0.7} distance={14}>
          <p className="font-cormorant text-[0.8125rem] font-medium tracking-[0.28em] uppercase text-[#DFC896] drop-shadow-[0_2px_8px_rgba(5,13,9,0.7)]">
            The Wedding Of
          </p>
        </MotionReveal>

        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.72} duration={0.85} distance={18}>
          <h1 className="font-exmouth mt-2 flex flex-col items-center text-[4.2rem] leading-[0.86] text-[#F6EEDC] drop-shadow-[0_4px_18px_rgba(5,13,9,0.72)]">
            <span>{INVITATION_DATA.couple.brideShort}</span>
            <span className="font-instrument my-1 text-[1.8rem] leading-none italic text-[#DFC896]">
              &amp;
            </span>
            <span>{INVITATION_DATA.couple.groomShort}</span>
          </h1>
        </MotionReveal>

        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.86} duration={0.75} distance={14}>
          <div className="flex flex-col items-center">
            <p className="font-cormorant mt-3 text-[0.8125rem] font-semibold tracking-[0.22em] text-[#DFC896] tabular-nums drop-shadow-[0_2px_8px_rgba(5,13,9,0.75)]">
              — {INVITATION_DATA.cover.dateCompact} —
            </p>

            <p className="font-eb mt-1 text-[0.875rem] text-[#DCE6D5]/95 drop-shadow-[0_2px_8px_rgba(5,13,9,0.75)]">
              {INVITATION_DATA.venueShort}
            </p>
          </div>
        </MotionReveal>
      </div>

      {/* Plane 5: Near-Midground Emerald Garden Hedges */}
      <div
        ref={hedgesRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -bottom-12 z-[12] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.5} duration={0.85} distance={34}>
          <Image
            src="/assets/parallax/hero-emerald-hedges.webp"
            alt=""
            width={1080}
            height={503}
            loading="eager"
            sizes="500px"
            className="h-auto w-full object-cover drop-shadow-[0_-10px_24px_rgba(4,10,7,0.55)]"
          />
        </MotionReveal>
      </div>

      {/* Plane 6A: Overhead Cascading Botanical Canopy */}
      <div
        ref={canopyLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -left-8 z-[16] w-[42%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-down" delay={0.78} duration={0.9} distance={26}>
          <Image
            src="/assets/parallax/hero-canopy-left.webp"
            alt=""
            width={520}
            height={713}
            loading="eager"
            sizes="220px"
            className="animate-goyang h-auto w-full drop-shadow-[0_12px_22px_rgba(4,10,7,0.5)]"
          />
        </MotionReveal>
      </div>

      <div
        ref={canopyRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -right-8 z-[16] w-[42%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-down" delay={0.84} duration={0.9} distance={26}>
          <Image
            src="/assets/parallax/hero-canopy-right.webp"
            alt=""
            width={497}
            height={768}
            loading="eager"
            sizes="220px"
            className="animate-goyang h-auto w-full drop-shadow-[0_12px_22px_rgba(4,10,7,0.5)]"
          />
        </MotionReveal>
      </div>

      {/* Plane 6B: Frontmost Grounded Calla Lilies & Garden Roses */}
      <div
        ref={floraLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-4 z-[20] w-[54%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.92} duration={0.9} distance={32}>
          <Image
            src="/assets/parallax/hero-flora-left.webp"
            alt=""
            width={620}
            height={615}
            loading="eager"
            sizes="260px"
            className="animate-sway-left h-auto w-full drop-shadow-[0_14px_26px_rgba(4,10,7,0.65)]"
          />
        </MotionReveal>
      </div>

      <div
        ref={floraRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-20 z-[20] w-[54%] will-change-transform"
      >
        <MotionReveal active={ready} observeViewport={false} preset="fade-up" delay={0.92} duration={0.9} distance={32}>
          <Image
            src="/assets/parallax/hero-flora-right.webp"
            alt=""
            width={620}
            height={608}
            loading="eager"
            sizes="260px"
            className="animate-sway-right h-auto w-full drop-shadow-[0_14px_26px_rgba(4,10,7,0.65)]"
          />
        </MotionReveal>
      </div>

      {/* Static Base Ground Blend into OpeningQuoteSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[22] h-20 bg-gradient-to-t from-[#08130D] via-[#08130D]/72 to-transparent"
      />
    </section>
  );
}
