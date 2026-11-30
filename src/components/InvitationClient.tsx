"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { EnvelopeCover } from "@/components/EnvelopeCover";
import { ParallaxHero } from "@/components/ParallaxHero";
import { OpeningQuoteSection } from "@/components/OpeningQuoteSection";
import { BrideGroomSection } from "@/components/BrideGroomSection";
import { LoveStorySection } from "@/components/LoveStorySection";
import { EventSection } from "@/components/EventSection";
import { HorizontalGallery } from "@/components/HorizontalGallery";
import { DresscodeSection } from "@/components/DresscodeSection";
import { ClosingSection } from "@/components/ClosingSection";
import { MusicPlayer } from "@/components/MusicPlayer";

interface InvitationClientProps {
  guestName: string;
}

export function InvitationClient({ guestName }: InvitationClientProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  return (
    <SmoothScrollProvider locked={!isOpened}>
      <audio ref={audioRef} src={INVITATION_DATA.audioSrc} loop preload="none" />

      {!isOpened ? (
        <EnvelopeCover
          guestName={guestName}
          onStartAudio={startAudio}
          onOpened={() => setIsOpened(true)}
        />
      ) : null}

      <div className="min-h-dvh w-full bg-[#07110C] overflow-x-clip lg:grid lg:grid-cols-[minmax(0,1fr)_430px_minmax(0,1fr)]">
        {/* Desktop Left Sticky Editorial Panel: The Groom */}
        <aside
          aria-label="Profil Mempelai Pria"
          className="bv-velvet-deep sticky top-0 hidden h-dvh flex-col items-center justify-between overflow-hidden border-r border-[#C8A96A]/15 px-8 py-12 lg:flex"
        >
          <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light">
            <Image
              src="/assets/ref/katsudoto/bg-cv.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 1px"
              className="object-cover"
            />
          </div>

          <Image
            src="/assets/ref/owlink/7d3f2540-d8d5-11f1-b610-6fa5a6b0bfa3.png"
            alt=""
            width={160}
            height={525}
            aria-hidden="true"
            className="animate-sway-left pointer-events-none absolute -bottom-10 -left-8 h-auto w-36 opacity-55"
          />

          <div className="relative z-10 text-center">
            <p className="font-cormorant text-[11px] tracking-[0.34em] uppercase text-[#C8A96A]">
              The Wedding Of
            </p>
            <p className="font-instrument mt-1 text-lg tracking-wider text-[#F6EEDC]/90">
              {INVITATION_DATA.dateDisplay}
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-5 h-60 w-44 overflow-hidden rounded-t-full border border-[#C8A96A]/55 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="relative h-full w-full overflow-hidden rounded-t-full">
                <Image
                  src="/photos/groom.webp"
                  alt={INVITATION_DATA.couple.groomFull}
                  fill
                  sizes="176px"
                  className="object-cover object-top sepia-[0.14] contrast-[1.04]"
                />
              </div>
            </div>
            <span className="font-cormorant text-[11px] tracking-[0.28em] uppercase text-[#C8A96A]">
              The Groom
            </span>
            <p className="font-exmouth mt-1 text-5xl leading-none text-[#F6EEDC]">
              {INVITATION_DATA.couple.groomShort}
            </p>
            <p className="font-cormorant mt-2 text-sm tracking-wide text-[#B9C4B0]">
              {INVITATION_DATA.couple.groomFull}
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2 text-center">
            <Image
              src="/assets/ref/katsudoto/Orn-03.png"
              alt=""
              width={48}
              height={24}
              aria-hidden="true"
              className="opacity-70"
            />
            <p className="font-cormorant max-w-[240px] text-xs leading-relaxed text-[#B9C4B0]/85">
              {INVITATION_DATA.venueShort}
            </p>
          </div>
        </aside>

        {/* Center 430px Signature Mobile Invitation Column */}
        <main className="relative mx-auto w-full max-w-[430px] overflow-x-clip bg-[#0B1912] shadow-[0_0_95px_rgba(0,0,0,0.92)] lg:border-x lg:border-[#C8A96A]/22">
          <ParallaxHero />
          <OpeningQuoteSection />
          <BrideGroomSection />
          <LoveStorySection />
          <EventSection />
          <HorizontalGallery />
          <DresscodeSection />
          <ClosingSection guestName={guestName} />
        </main>

        {/* Desktop Right Sticky Editorial Panel: The Bride */}
        <aside
          aria-label="Profil Mempelai Wanita"
          className="bv-velvet-deep sticky top-0 hidden h-dvh flex-col items-center justify-between overflow-hidden border-l border-[#C8A96A]/15 px-8 py-12 lg:flex"
        >
          <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light">
            <Image
              src="/assets/ref/katsudoto/bg-pp.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 1px"
              className="object-cover"
            />
          </div>

          <Image
            src="/assets/ref/katsudoto/Orn-12.png"
            alt=""
            width={165}
            height={205}
            aria-hidden="true"
            className="animate-sway-right pointer-events-none absolute -top-6 -right-4 h-auto w-36 opacity-65"
          />

          <div className="relative z-10 text-center">
            <p className="font-cormorant text-[11px] tracking-[0.34em] uppercase text-[#C8A96A]">
              Kepada Yth. Tamu Undangan
            </p>
            <p className="font-instrument mt-1 max-w-[260px] text-lg italic text-[#F6EEDC]">
              {guestName}
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-5 h-60 w-44 overflow-hidden rounded-t-full border border-[#C8A96A]/55 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="relative h-full w-full overflow-hidden rounded-t-full">
                <Image
                  src="/photos/bride.webp"
                  alt={INVITATION_DATA.couple.brideFull}
                  fill
                  sizes="176px"
                  className="object-cover object-top sepia-[0.14] contrast-[1.04]"
                />
              </div>
            </div>
            <span className="font-cormorant text-[11px] tracking-[0.28em] uppercase text-[#C8A96A]">
              The Bride
            </span>
            <p className="font-exmouth mt-1 text-5xl leading-none text-[#F6EEDC]">
              {INVITATION_DATA.couple.brideShort}
            </p>
            <p className="font-cormorant mt-2 text-sm tracking-wide text-[#B9C4B0]">
              {INVITATION_DATA.couple.brideFull}
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-1 text-center">
            <p className="font-cormorant text-xs tracking-[0.22em] uppercase text-[#C8A96A]/90">
              12 Desember 2026
            </p>
            <p className="font-eb text-xs text-[#B9C4B0]/80">
              Akad 08.30 WIB &bull; Resepsi 11.30 WIB
            </p>
          </div>
        </aside>
      </div>

      {isOpened ? (
        <MusicPlayer isPlaying={isPlaying} onToggle={toggleAudio} />
      ) : null}
    </SmoothScrollProvider>
  );
}
