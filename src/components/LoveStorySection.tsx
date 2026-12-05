"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { PolaroidCard } from "@/components/ui/PolaroidCard";
import { LaceDivider } from "@/components/ui/LaceDivider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { usePhotoLightbox } from "@/components/PhotoLightboxProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STORY_SLIDES: LightboxSlide[] = INVITATION_DATA.loveStory.map((ch) => ({
  src: ch.photo,
  alt: ch.photoAlt,
  title: `${ch.year} · ${ch.title}`,
  description: ch.summary,
}));

export function LoveStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const prevIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const { openLightbox } = usePhotoLightbox();

  const chapters = INVITATION_DATA.loveStory;

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const section = sectionRef.current;
      if (prefersReduced || !section) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-story-card]", section);
      const photos = gsap.utils.toArray<HTMLElement>("[data-story-photo]", section);
      if (cards.length <= 1 || cards.length !== photos.length) return;

      cards.forEach((card, i) => {
        gsap.set(card, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 20 });
      });
      photos.forEach((photo, i) => {
        gsap.set(photo, {
          autoAlpha: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 22,
          scale: i === 0 ? 1 : 0.94,
          rotation: i === 0 ? -2 : i % 2 === 1 ? 4 : -4,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${(chapters.length - 1) * 520}`,
          pin: true,
          scrub: 0.35,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              chapters.length - 1,
              Math.round(self.progress * (chapters.length - 1))
            );
            if (idx !== prevIndexRef.current) {
              prevIndexRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 0; i < chapters.length - 1; i += 1) {
        const nextTilt = (i + 1) % 2 === 1 ? 2.2 : -2.2;
        tl.to(
          cards[i],
          { autoAlpha: 0, y: -18, duration: 0.2, ease: "power2.in" },
          i + 0.32
        )
          .to(
            photos[i],
            { autoAlpha: 0, y: -20, scale: 0.94, duration: 0.2, ease: "power2.in" },
            i + 0.32
          )
          .to(
            cards[i + 1],
            { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" },
            i + 0.48
          )
          .to(
            photos[i + 1],
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: nextTilt,
              duration: 0.24,
              ease: "power2.out",
            },
            i + 0.48
          );
      }

      // Pad timeline length to match (chapters.length - 1) so midpoints align with 0.25 and 0.75
      tl.set({}, {}, chapters.length - 1);

      return () => {
        triggerRef.current = null;
      };
    },
    { scope: sectionRef }
  );

  function handleSelectChapter(idx: number) {
    const st = triggerRef.current;
    if (st && chapters.length > 1) {
      const targetY = st.start + (idx / (chapters.length - 1)) * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    prevIndexRef.current = idx;
    setActiveIndex(idx);
  }

  return (
    <section
      ref={sectionRef}
      id="kisah-kami"
      aria-label="Cerita perjalanan cinta Nadia dan Arga"
      className="bv-velvet relative flex h-lvh min-h-[660px] w-full flex-col justify-between overflow-hidden px-5 py-7 pb-[max(2.25rem,env(safe-area-inset-bottom))] text-[#F6EEDC] sm:py-9"
    >
      {/* Top-Left Velvet Rose Cluster */}
      <div aria-hidden="true" className="pointer-events-none absolute top-2 -left-6 z-[1] w-28">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.8} distance={20}>
          <Image
            src="/assets/florals/peony-cluster-emerald.webp"
            alt=""
            width={220}
            height={190}
            sizes="112px"
            className="animate-sway-left h-auto w-28 opacity-50"
          />
        </MotionReveal>
      </div>

      {/* Top-Right Draped Pearls + Cascading White Orchid */}
      <div aria-hidden="true" className="pointer-events-none absolute top-2 -right-8 z-[1] w-32">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.8} distance={20}>
          <div className="relative">
            <Image
              src="/assets/ornaments/pearl-drape-ivory.webp"
              alt=""
              width={280}
              height={190}
              sizes="128px"
              className="h-auto w-32 opacity-35"
            />
            <Image
              src="/assets/florals/orchid-cascade-white.webp"
              alt=""
              width={512}
              height={636}
              sizes="64px"
              className="animate-goyang absolute top-1 right-4 h-auto w-16 opacity-65 drop-shadow-[0_8px_14px_rgba(4,10,7,0.45)]"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Left Velvet Rose + White Orchid Peek */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-3 -left-6 z-[3] w-28">
        <MotionReveal preset="fade-up" delay={0.14} duration={0.8} distance={20}>
          <div className="relative">
            <Image
              src="/assets/florals/rose-bud-emerald.webp"
              alt=""
              width={180}
              height={196}
              sizes="96px"
              className="animate-sway-left h-auto w-24 opacity-50"
            />
            <Image
              src="/assets/florals/orchid-cluster-ivory.webp"
              alt=""
              width={360}
              height={360}
              sizes="64px"
              className="absolute -bottom-1 left-2 h-auto w-16 opacity-75 drop-shadow-[0_6px_12px_rgba(4,10,7,0.5)]"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Right Mirrored Velvet Rose + White Orchid Peek */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-3 z-[3] w-28">
        <MotionReveal preset="fade-up" delay={0.14} duration={0.8} distance={20}>
          <div className="relative">
            <div className="ml-auto w-24 -scale-x-100">
              <Image
                src="/assets/florals/rose-bud-emerald.webp"
                alt=""
                width={180}
                height={196}
                sizes="96px"
                className="animate-sway-right h-auto w-full opacity-50"
              />
            </div>
            <div className="absolute right-2 -bottom-1 w-16 -scale-x-100">
              <Image
                src="/assets/florals/orchid-cluster-ivory.webp"
                alt=""
                width={360}
                height={360}
                sizes="64px"
                className="h-auto w-full opacity-75 drop-shadow-[0_6px_12px_rgba(4,10,7,0.5)]"
              />
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Smooth Bottom Atmospheric Blend into EventSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-[#08120D] via-[#08120D]/70 to-transparent"
      />

      {/* Top Header + Chapter Year Stepper */}
      <header className="relative z-10 text-center">
        <MotionReveal preset="fade-up" delay={0.06} duration={0.75} distance={18}>
          <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
            Our Journey
          </p>
          <h2 className="section-heading mt-0.5 text-[#F6EEDC]">Cerita Perjalanan Kami</h2>
          <LaceDivider variant="filigree" className="my-2" />

          <div className="mt-2.5 flex items-center justify-center gap-2" role="tablist" aria-label="Pilih bab perjalanan">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectChapter(idx)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 font-cormorant text-xs font-bold tracking-[0.2em] transition-[background-color,color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896] ${
                    isActive
                      ? "border-[#DFC896] bg-[#C8A96A] text-[#102017]"
                      : "border-[#C8A96A]/40 bg-[#132B20]/60 text-[#DFC896]/85 hover:border-[#C8A96A]"
                  }`}
                >
                  {chapter.year}
                </button>
              );
            })}
          </div>
        </MotionReveal>
      </header>

      {/* Center Anchored Story Card & Polaroid Stack with Generous Spacing */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center gap-6 py-4 sm:gap-7">
        {/* Stacked Narrative Cards */}
        <MotionReveal preset="fade-up" delay={0.16} duration={0.8} distance={22} className="w-full">
          <div className="relative h-[156px] w-full sm:h-[164px]">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={chapter.year}
                  data-story-card
                  aria-hidden={!isActive}
                  className={`deckled-paper absolute inset-0 flex flex-col justify-center overflow-hidden rounded-sm px-5 py-3.5 text-[#17271D] ${
                    isActive ? "z-10" : "pointer-events-none z-0 opacity-0"
                  }`}
                >
                  <Image
                    src="/assets/ornaments/paper-torn-edge.webp"
                    alt=""
                    width={380}
                    height={120}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-9 w-full object-cover opacity-18 mix-blend-multiply"
                  />
                  <div className="relative z-10">
                    <p className="font-cormorant text-xs font-bold tracking-[0.24em] text-[#8E6F36]">
                      BAB {idx + 1} &bull; {chapter.year}
                    </p>
                    <h3 className="font-instrument mt-0.5 text-[1.35rem] leading-tight text-[#17271D]">
                      {chapter.title}
                    </h3>
                    <p className="font-eb mt-1.5 text-[0.86rem] leading-[1.48] text-[#465747]">
                      {chapter.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </MotionReveal>

        {/* Stacked Polaroids Synced with Active Chapter */}
        <MotionReveal preset="fade-up" delay={0.26} duration={0.8} distance={24}>
          <div className="relative mx-auto h-[228px] w-[174px] sm:h-[248px] sm:w-[190px]">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`${chapter.year}-photo`}
                  data-story-photo
                  className={`absolute inset-0 flex items-center justify-center ${
                    isActive ? "z-10 pointer-events-auto" : "z-0 pointer-events-none opacity-0"
                  }`}
                >
                  <PolaroidCard
                    src={chapter.photo}
                    alt={chapter.photoAlt}
                    caption={chapter.caption}
                    withOrchidTape={chapter.withOrchidTape}
                    compact
                    sizes="190px"
                    className="w-full"
                    onClick={() => openLightbox(STORY_SLIDES, idx)}
                  />
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </div>

      {/* Bottom Scroll Progress Cue */}
      <footer className="relative z-10 px-12 pt-2 text-center sm:px-4 sm:hidden">
        <MotionReveal preset="fade" delay={0.32} duration={0.7}>
          <p className="font-cormorant text-[11px] leading-snug tracking-[0.18em] uppercase text-[#C8A96A]/90">
            {activeIndex + 1} / {chapters.length} &bull; Gulir halaman atau klik foto
          </p>
        </MotionReveal>
      </footer>
    </section>
  );
}
