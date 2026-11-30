"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { MailOpen, Sparkles } from "lucide-react";
import { INVITATION_DATA } from "@/lib/invitation-data";

interface EnvelopeCoverProps {
  guestName: string;
  onStartAudio: () => void;
  onOpened: () => void;
}

const POCKET_PHOTOS = [
  {
    src: "/photos/couple-hero.webp",
    alt: "Potret prewedding Nadia dan Arga",
    caption: "Nadia & Arga",
  },
  {
    src: "/photos/bride.webp",
    alt: "Potret Nadia Larasati",
    caption: "The Bride · Nadia",
  },
  {
    src: "/photos/groom.webp",
    alt: "Potret Arga Pramudya",
    caption: "The Groom · Arga",
  },
];

export function EnvelopeCover({
  guestName,
  onStartAudio,
  onOpened,
}: EnvelopeCoverProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const polaroidRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const leftFloralRef = useRef<HTMLDivElement | null>(null);
  const rightFloralRef = useRef<HTMLDivElement | null>(null);

  const [isPhotoExpanded, setIsPhotoExpanded] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const currentPhoto = POCKET_PHOTOS[photoIndex] ?? POCKET_PHOTOS[0];

  function handlePolaroidClick() {
    if (isOpening) return;
    if (!isPhotoExpanded) {
      setIsPhotoExpanded(true);
      return;
    }
    setPhotoIndex((prev) => (prev + 1) % POCKET_PHOTOS.length);
  }

  function handleOpenInvitation() {
    if (isOpening) return;
    setIsOpening(true);
    onStartAudio();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !overlayRef.current) {
      onOpened();
      return;
    }

    setIsPhotoExpanded(true);

    const tl = gsap.timeline({
      onComplete: onOpened,
    });

    if (sealRef.current) {
      tl.to(
        sealRef.current,
        {
          scale: 1.24,
          rotation: 16,
          opacity: 0,
          duration: 0.42,
          ease: "power2.out",
        },
        0
      );
    }

    if (polaroidRef.current) {
      tl.to(
        polaroidRef.current,
        {
          y: -18,
          duration: 0.45,
          ease: "power2.out",
        },
        0.05
      );
    }

    if (leftFloralRef.current) {
      tl.to(
        leftFloralRef.current,
        {
          x: -26,
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        },
        0.12
      );
    }

    if (rightFloralRef.current) {
      tl.to(
        rightFloralRef.current,
        {
          x: 26,
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        },
        0.12
      );
    }

    if (cardRef.current) {
      tl.to(
        cardRef.current,
        {
          y: -24,
          opacity: 0.9,
          duration: 0.48,
          ease: "power2.out",
        },
        0.18
      );
    }

    tl.to(
      overlayRef.current,
      {
        yPercent: -104,
        opacity: 0,
        duration: 1.05,
        ease: "power3.inOut",
      },
      0.34
    );
  }

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Pernikahan Nadia & Arga"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E09]/82 backdrop-blur-xs"
    >
      <div className="bv-velvet relative flex h-dvh w-full max-w-[430px] flex-col items-center justify-between overflow-hidden px-5 py-7 shadow-[0_0_95px_rgba(0,0,0,0.95)] lg:border-x lg:border-[#C8A96A]/25">
        {/* Painted misty backdrop accent behind envelope header */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-60 opacity-30 mix-blend-soft-light">
          <Image
            src="/assets/ref/katsudoto/bg-cv.png"
            alt=""
            fill
            sizes="430px"
            priority
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B1912]" />
        </div>

        {/* Fine gold framing border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#C8A96A]/22"
        />

        {/* Top Title Lockup */}
        <header className="relative z-10 flex flex-col items-center pt-2 text-center">
          <p className="font-cormorant text-[11px] tracking-[0.34em] uppercase text-[#C8A96A]">
            The Wedding Of
          </p>
          <h1 className="font-exmouth mt-1 text-[3.35rem] leading-[0.95] text-[#F6EEDC] drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
            {INVITATION_DATA.couple.brideShort}
            <span className="font-instrument mx-2 text-3xl italic text-[#C8A96A]">
              &amp;
            </span>
            {INVITATION_DATA.couple.groomShort}
          </h1>
          <p className="font-cormorant mt-2 text-xs tracking-[0.26em] uppercase text-[#B9C4B0]">
            {INVITATION_DATA.dateDisplay}
          </p>
        </header>

        {/* Center Interactive Pocket Envelope Assembly */}
        <div className="relative z-20 my-auto flex w-full max-w-[366px] flex-col items-center">
          <div className="relative aspect-[600/560] w-full">
            {/* Layer 1: Back Envelope Pocket Silhouette */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[82%]">
              <Image
                src="/assets/ref/katsudoto/Orn-33.png"
                alt=""
                fill
                sizes="366px"
                priority
                className="object-contain object-bottom brightness-[0.86] contrast-[1.06] drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)]"
              />
            </div>

            {/* Swirling botanical sprays peeking from behind pocket */}
            <div
              ref={leftFloralRef}
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-4 z-15 w-[38%]"
            >
              <Image
                src="/assets/ref/katsudoto/Orn-10.png"
                alt=""
                width={408}
                height={517}
                className="animate-sway-left h-auto w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div
              ref={rightFloralRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-4 -right-5 z-15 w-[34%]"
            >
              <Image
                src="/assets/ref/katsudoto/Orn-11.png"
                alt=""
                width={497}
                height={519}
                className="animate-sway-right h-auto w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Hint label pointing at clickable Polaroid */}
            {!isPhotoExpanded ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[6%] right-[12%] z-25 w-[36%] opacity-90"
              >
                <Image
                  src="/assets/ref/katsudoto/Orn-click.png"
                  alt=""
                  width={360}
                  height={64}
                  className="animate-sway-center h-auto w-full"
                />
              </div>
            ) : null}

            {/* Layer 2: Clickable Pop-Out Polaroid (expands upright on first click, cycles photos on subsequent clicks) */}
            <button
              ref={polaroidRef}
              type="button"
              onClick={handlePolaroidClick}
              aria-label={
                isPhotoExpanded
                  ? `Ganti foto pratinjau (${photoIndex + 1} dari ${POCKET_PHOTOS.length})`
                  : "Klik kartu foto untuk melihat lebih jelas"
              }
              aria-pressed={isPhotoExpanded}
              className={`group absolute z-20 cursor-pointer bg-[#FBF7EE] p-2 pb-6 shadow-[0_16px_32px_rgba(0,0,0,0.52)] ring-1 ring-[#C8A96A]/35 transition-[transform,width,left,top,box-shadow] duration-[680ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896] ${
                isPhotoExpanded
                  ? "-top-[10%] left-[19%] w-[62%] rotate-0 shadow-[0_28px_56px_rgba(0,0,0,0.72)]"
                  : "top-[14%] left-[11%] w-[43%] -rotate-[9.5deg] hover:-translate-y-2 hover:-rotate-[6deg]"
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#132B20]">
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  sizes="(max-width: 430px) 62vw, 240px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="font-exmouth mt-1.5 text-center text-lg leading-none text-[#27382C]">
                {currentPhoto.caption}
              </p>
              {isPhotoExpanded ? (
                <span className="font-cormorant mt-0.5 block text-center text-[10px] tracking-[0.14em] uppercase text-[#5C6B5B]">
                  {photoIndex + 1}/{POCKET_PHOTOS.length} &bull; Klik foto lagi
                </span>
              ) : null}
            </button>

            {/* Layer 3: Inner Invitation Letter Card peaking above front pocket */}
            <div
              ref={cardRef}
              className="deckled-paper pointer-events-none absolute right-[8%] bottom-[24%] z-22 w-[48%] rounded-t-xl border border-[#C8A96A]/40 px-3.5 py-3 text-right shadow-md"
            >
              <p className="font-cormorant text-[9px] tracking-[0.22em] uppercase text-[#465747]">
                Kepada Yth.
              </p>
              <p className="font-instrument mt-0.5 line-clamp-2 text-[1.05rem] leading-tight italic text-[#17271D]">
                {guestName}
              </p>
              <div className="mt-1.5 ml-auto h-px w-10 bg-[#C8A96A]/65" />
            </div>

            {/* Layer 4: Front Pocket Flap (keeps Polaroid bottom tucked inside pocket!) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[54%]">
              <Image
                src="/assets/ref/katsudoto/Orn-01.png"
                alt=""
                fill
                sizes="366px"
                priority
                className="object-contain object-bottom brightness-[0.88] contrast-[1.06] drop-shadow-[0_-4px_14px_rgba(0,0,0,0.35)]"
              />
            </div>

            {/* Layer 5: Foreground Pearl Strand & White Calla Bloom */}
            <Image
              src="/assets/ref/katsudoto/Orn-17.png"
              alt=""
              width={752}
              height={512}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[4%] -left-[8%] z-35 h-auto w-[46%] opacity-90 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
            />
            <Image
              src="/assets/ref/katsudoto/Orn-15.png"
              alt=""
              width={388}
              height={492}
              aria-hidden="true"
              className="animate-sway-right pointer-events-none absolute -right-[6%] -bottom-[4%] z-35 h-auto w-[34%] drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
            />

            {/* Layer 6: Clickable Interactive Gold Wax Seal at Flap Apex */}
            <button
              ref={sealRef}
              type="button"
              onClick={handleOpenInvitation}
              aria-label="Klik segel lilin untuk membuka undangan"
              className="group absolute bottom-[22%] left-1/2 z-40 -translate-x-1/2 cursor-pointer rounded-full transition-transform duration-300 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC896]"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-[#DFC896]/55 opacity-75 transition-transform duration-500 group-hover:scale-115"
              />
              <Image
                src="/assets/ornaments/wax-seal-gold.webp"
                alt="Segel lilin emas"
                width={76}
                height={76}
                priority
                className="h-16 w-16 rounded-full object-cover shadow-[0_10px_24px_rgba(0,0,0,0.72)]"
              />
            </button>
          </div>
        </div>

        {/* Bottom Interactive Trigger & Guest Info */}
        <footer className="relative z-20 flex w-full flex-col items-center gap-3 pb-2 text-center">
          <button
            type="button"
            onClick={handleOpenInvitation}
            disabled={isOpening}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#DFC896]/70 bg-gradient-to-b from-[#DFC896] to-[#C8A96A] px-7 py-3 font-cormorant text-xs font-bold tracking-[0.24em] uppercase text-[#102017] shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-[transform,filter] duration-200 hover:brightness-108 active:scale-[0.98] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
          >
            <MailOpen className="h-4 w-4" aria-hidden="true" />
            <span>{isOpening ? "Membuka Undangan..." : "Open Invitation"}</span>
          </button>

          <p className="inline-flex items-center gap-1.5 font-cormorant text-[11px] tracking-[0.16em] text-[#B9C4B0]/90">
            <Sparkles className="h-3 w-3 text-[#C8A96A]" aria-hidden="true" />
            <span>
              {isPhotoExpanded
                ? "Klik foto lagi untuk berganti, atau tekan segel emas untuk masuk"
                : "Klik foto pada amplop atau segel emas untuk animasi"}
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}
