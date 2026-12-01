"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { PolaroidCard } from "@/components/ui/PolaroidCard";
import { LaceDivider } from "@/components/ui/LaceDivider";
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
        gsap.set(card, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 24 });
      });
      photos.forEach((photo, i) => {
        gsap.set(photo, {
          autoAlpha: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 26,
          scale: i === 0 ? 1 : 0.94,
          rotation: i === 0 ? -2 : i % 2 === 1 ? 4 : -4,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${chapters.length * 520}`,
          pin: true,
          scrub: 0.7,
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
          { autoAlpha: 0, y: -22, duration: 0.45, ease: "power2.in" },
          i
        )
          .to(
            photos[i],
            { autoAlpha: 0, y: -24, scale: 0.94, duration: 0.45, ease: "power2.in" },
            i
          )
          .to(
            cards[i + 1],
            { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
            i + 0.25
          )
          .to(
            photos[i + 1],
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: nextTilt,
              duration: 0.55,
              ease: "power2.out",
            },
            i + 0.25
          );
      }

      // Brief hold so the final chapter settles before unpinning
      tl.to({}, { duration: 0.25 });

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
      className="bv-velvet relative flex h-dvh w-full flex-col justify-between overflow-hidden px-5 py-8 text-[#F6EEDC] sm:py-10"
    >
      {/* Draped Pearls in upper corner */}
      <Image
        src="/assets/ref/katsudoto/Orn-17.png"
        alt=""
        width={280}
        height={190}
        aria-hidden="true"
        className="pointer-events-none absolute top-4 -right-12 z-0 w-40 opacity-50"
      />

      {/* Compact Top Header + Chapter Year Stepper */}
      <header className="relative z-10 text-center">
        <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
          Our Journey
        </p>
        <h2 className="section-heading mt-0.5 text-[#F6EEDC]">Cerita Perjalanan Kami</h2>
        <LaceDivider variant="filigree" className="my-2.5" />

        <div className="mt-2 flex items-center justify-center gap-2" role="tablist" aria-label="Pilih bab perjalanan">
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
      </header>

      {/* Center Anchored Story Card & Polaroid Stack */}
      <div className="relative z-10 my-auto flex flex-col items-center gap-4">
        {/* Stacked Narrative Cards */}
        <div className="relative h-[186px] w-full sm:h-[178px]">
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={chapter.year}
                data-story-card
                aria-hidden={!isActive}
                className={`deckled-paper absolute inset-0 flex flex-col justify-center overflow-hidden rounded-sm px-5 py-4 text-[#17271D] ${
                  isActive ? "z-10" : "pointer-events-none z-0 opacity-0"
                }`}
              >
                <Image
                  src="/assets/ref/katsudoto/Orn-09.png"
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
                  <h3 className="font-instrument mt-0.5 text-[1.45rem] leading-tight text-[#17271D]">
                    {chapter.title}
                  </h3>
                  <p className="font-eb mt-1.5 text-[0.88rem] leading-[1.52] text-[#465747]">
                    {chapter.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Stacked Polaroids Synced with Active Chapter */}
        <div className="relative mx-auto h-[265px] w-[190px] sm:h-[282px] sm:w-[205px]">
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
                  sizes="205px"
                  className="w-full"
                  onClick={() => openLightbox(STORY_SLIDES, idx)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Scroll Progress Cue */}
      <footer className="relative z-10 px-12 text-center sm:px-4">
        <p className="font-cormorant text-[11px] leading-snug tracking-[0.18em] uppercase text-[#C8A96A]/90">
          {activeIndex + 1} / {chapters.length} &bull; Gulir halaman atau klik foto
        </p>
      </footer>
    </section>
  );
}
