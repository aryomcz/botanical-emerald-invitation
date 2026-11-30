"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { PolaroidCard } from "@/components/ui/PolaroidCard";
import { LaceDivider } from "@/components/ui/LaceDivider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LoveStorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !sectionRef.current) return;

      const items = sectionRef.current.querySelectorAll<HTMLElement>("[data-story-item]");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <BotanicalSection id="kisah-kami" variant="velvet" bottomLace className="py-16">
      {/* Draped Pearls in upper corner */}
      <Image
        src="/assets/ref/katsudoto/Orn-17.png"
        alt=""
        width={280}
        height={190}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 -right-12 z-0 w-44 opacity-55"
      />

      <div ref={sectionRef} className="relative z-10">
        <div className="text-center">
          <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
            Our Journey
          </p>
          <h2 className="section-heading mt-1 text-[#F6EEDC]">Cerita Perjalanan Kami</h2>
          <p className="body-copy mx-auto mt-2.5 max-w-[36ch] text-[#B9C4B0]">
            Setiap pertemuan kecil menuntun kami menuju satu janji yang sama.
          </p>
          <LaceDivider variant="filigree" className="my-4" />
        </div>

        <div className="mt-8 space-y-12">
          {INVITATION_DATA.loveStory.map((chapter, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div key={chapter.year} data-story-item className="flex flex-col items-center gap-6">
                <div className="w-full">
                  <div className="deckled-paper relative overflow-hidden rounded-sm p-6 text-[#17271D]">
                    <Image
                      src="/assets/ref/katsudoto/Orn-09.png"
                      alt=""
                      width={380}
                      height={120}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full object-cover opacity-20 mix-blend-multiply"
                    />
                    <div className="relative z-10">
                      <p className="font-cormorant text-sm font-bold tracking-[0.22em] text-[#8E6F36]">
                        {chapter.year}
                      </p>
                      <h3 className="font-instrument mt-1 text-[1.55rem] leading-tight text-[#17271D]">
                        {chapter.title}
                      </h3>
                      <p className="body-copy mt-2.5 text-[#465747]">{chapter.summary}</p>
                    </div>
                  </div>
                </div>

                <PolaroidCard
                  src={chapter.photo}
                  alt={chapter.photoAlt}
                  caption={chapter.caption}
                  withOrchidTape={chapter.withOrchidTape}
                  sizes="270px"
                  className={`w-[250px] ${
                    isEven ? "rotate-[2.2deg]" : "-rotate-[2.2deg]"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </BotanicalSection>
  );
}
