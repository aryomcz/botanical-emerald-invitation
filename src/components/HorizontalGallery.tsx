"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { PolaroidCard } from "@/components/ui/PolaroidCard";
import { usePhotoLightbox } from "@/components/PhotoLightboxProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GALLERY_SLIDES: LightboxSlide[] = INVITATION_DATA.galleryPhotos.map((photo) => ({
  src: photo.src,
  alt: photo.alt,
  title: INVITATION_DATA.couple.shortNames,
  description: photo.caption,
}));

export function HorizontalGallery() {
  const { openLightbox } = usePhotoLightbox();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (prefersReduced || !section || !track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - section.clientWidth + 32);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(460, getDistance())}`,
          pin: true,
          scrub: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.12, self.progress)})`;
            }
          },
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="galeri"
      aria-label="Galeri potret kebersamaan"
      className="bv-velvet-deep relative flex h-lvh w-full flex-col justify-between overflow-hidden py-14 sm:py-16"
    >
      {/* Velvet theater curtain texture */}
      <div className="pointer-events-none absolute inset-0 opacity-22 mix-blend-soft-light">
        <Image
          src="/assets/textures/velvet-curtain-drape.webp"
          alt=""
          fill
          sizes="430px"
          className="object-cover"
        />
      </div>

      {/* Seamless Top & Bottom Atmospheric Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-[#08120D] via-[#08120D]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-[#07120C] via-[#07120C]/65 to-transparent"
      />

      {/* Floral accent corners */}
      <Image
        src="/assets/florals/gypsophila-spray-white.webp"
        alt=""
        width={130}
        height={210}
        aria-hidden="true"
        className="animate-sway-right pointer-events-none absolute top-4 -right-8 z-[2] w-28 opacity-45"
      />

      <div className="relative z-10 px-6 text-center">
        <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
          Sweet Memories
        </p>
        <h2 className="section-heading mt-1 text-[#F6EEDC]">Potret Kebersamaan</h2>
        <p className="body-copy mx-auto mt-2 max-w-[34ch] text-[#B9C4B0]">
          Dari kabut pagi hingga temaram senja, setiap bingkai menyimpan langkah kami menuju hari bahagia. Klik foto untuk memperbesar.
        </p>
      </div>

      {/* Generous vertical breathing room so rotated Polaroids & orchids never clip */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center overflow-x-clip overflow-y-visible py-4 sm:py-6">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-6 px-8 will-change-transform"
        >
          {INVITATION_DATA.galleryPhotos.map((photo, idx) => (
            <div key={`${photo.caption}-${idx}`} className="w-[218px] shrink-0 py-3">
              <PolaroidCard
                src={photo.src}
                alt={photo.alt}
                caption={photo.caption}
                withOrchidTape={idx % 2 === 0}
                compact
                sizes="218px"
                className={idx % 2 === 0 ? "-rotate-[1.8deg]" : "rotate-[1.8deg]"}
                onClick={() => openLightbox(GALLERY_SLIDES, idx)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#1E3A2F]">
          <div
            ref={progressRef}
            className="h-full origin-left bg-[#C8A96A] will-change-transform"
            style={{ transform: "scaleX(0.12)" }}
          />
        </div>
        <p className="font-cormorant mt-2.5 text-center text-xs tracking-[0.2em] uppercase text-[#C8A96A]/90">
          Geser halaman ke bawah untuk menelusuri galeri
        </p>
      </div>
    </section>
  );
}
