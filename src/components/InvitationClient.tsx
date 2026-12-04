"use client";

import Image from "next/image";
import { type ReactNode, useCallback, useRef, useState } from "react";
import { INVITATION_DATA, type LightboxSlide } from "@/lib/invitation-data";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PhotoLightboxProvider, usePhotoLightbox } from "@/components/PhotoLightboxProvider";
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

const SIDE_PANEL_SLIDES: LightboxSlide[] = [
  {
    src: "/photos/groom.webp",
    alt: `Potret ${INVITATION_DATA.couple.groomFull}`,
    title: INVITATION_DATA.couple.groomFull,
    description: INVITATION_DATA.couple.groomParents,
  },
  {
    src: "/photos/bride.webp",
    alt: `Potret ${INVITATION_DATA.couple.brideFull}`,
    title: INVITATION_DATA.couple.brideFull,
    description: INVITATION_DATA.couple.brideParents,
  },
];

interface SidePanelProps {
  side: "left" | "right";
  bgSrc: string;
  floralSrc: string;
  floralClass: string;
  topLabel: string;
  topTitle: string;
  topTitleItalic?: boolean;
  roleLabel: string;
  shortName: string;
  fullName: string;
  photoSrc: string;
  slideIndex: number;
  footerSlot: ReactNode;
  onOpenPhoto: (index: number) => void;
}

function EditorialSidePanel({
  side,
  bgSrc,
  floralSrc,
  floralClass,
  topLabel,
  topTitle,
  topTitleItalic = false,
  roleLabel,
  shortName,
  fullName,
  photoSrc,
  slideIndex,
  footerSlot,
  onOpenPhoto,
}: SidePanelProps) {
  const borderClass = side === "left" ? "border-r" : "border-l";

  return (
    <aside
      aria-label={`Profil ${fullName}`}
      className={`bv-velvet-deep sticky top-0 hidden h-dvh flex-col items-center justify-between overflow-hidden ${borderClass} border-[#C8A96A]/15 px-6 py-9 xl:px-8 xl:py-11 lg:flex`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light">
        <Image src={bgSrc} alt="" fill sizes="(min-width: 1024px) 33vw, 1px" className="object-cover" />
      </div>

      <Image src={floralSrc} alt="" width={165} height={360} aria-hidden="true" className={floralClass} />

      <div className="relative z-10 text-center">
        <p className="font-cormorant text-[0.8125rem] font-semibold tracking-[0.18em] uppercase text-[#DFC896] min-[1400px]:tracking-[0.26em]">{topLabel}</p>
        <p className={`font-instrument mt-1.5 max-w-[290px] text-[1.45rem] leading-snug text-[#F6EEDC] ${topTitleItalic ? "italic" : "tracking-wide tabular-nums"}`}>
          {topTitle}
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <button
          type="button"
          onClick={() => onOpenPhoto(slideIndex)}
          aria-label={`Perbesar foto ${fullName}`}
          className="group relative mb-4 h-60 w-44 cursor-zoom-in overflow-hidden rounded-t-full border border-[#C8A96A]/55 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC896]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-t-full">
            <Image
              src={photoSrc}
              alt={fullName}
              fill
              sizes="176px"
              className="object-cover object-top sepia-[0.14] contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </div>
        </button>
        <span className="font-cormorant text-[0.8125rem] font-semibold tracking-[0.26em] uppercase text-[#DFC896]">{roleLabel}</span>
        <p className="font-exmouth mt-1.5 text-[3.5rem] leading-none text-[#F6EEDC]">{shortName}</p>
        <p className="font-cormorant mt-2 text-[1.125rem] font-medium tracking-wide text-[#E6EDE2]">{fullName}</p>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">{footerSlot}</div>
    </aside>
  );
}

function InvitationContent({
  guestName,
  isOpened,
  isHeroRevealed,
  isPlaying,
  startAudio,
  toggleAudio,
  onRevealStart,
  onOpened,
}: {
  guestName: string;
  isOpened: boolean;
  isHeroRevealed: boolean;
  isPlaying: boolean;
  startAudio: () => void;
  toggleAudio: () => void;
  onRevealStart: () => void;
  onOpened: () => void;
}) {
  const { openLightbox } = usePhotoLightbox();
  const handleOpenSidePhoto = (idx: number) => openLightbox(SIDE_PANEL_SLIDES, idx);

  return (
    <>
      {!isOpened ? (
        <EnvelopeCover
          guestName={guestName}
          onStartAudio={startAudio}
          onRevealStart={onRevealStart}
          onOpened={onOpened}
        />
      ) : null}

      <div className="min-h-dvh w-full bg-[#07110C] overflow-x-clip lg:grid lg:grid-cols-[minmax(0,1fr)_430px_minmax(0,1fr)]">
        <EditorialSidePanel
          side="left"
          bgSrc="/assets/ref/katsudoto/bg-cv.png"
          floralSrc="/assets/ref/owlink/7d3f2540-d8d5-11f1-b610-6fa5a6b0bfa3.png"
          floralClass="animate-sway-left pointer-events-none absolute -bottom-10 -left-8 h-auto w-36 opacity-55"
          topLabel="The Wedding Of"
          topTitle={INVITATION_DATA.dateDisplay}
          roleLabel="The Groom"
          shortName={INVITATION_DATA.couple.groomShort}
          fullName={INVITATION_DATA.couple.groomFull}
          photoSrc="/photos/groom.webp"
          slideIndex={0}
          onOpenPhoto={handleOpenSidePhoto}
          footerSlot={
            <>
              <Image src="/assets/ref/katsudoto/Orn-03.png" alt="" width={48} height={24} aria-hidden="true" className="opacity-70" />
              <p className="font-cormorant max-w-[280px] text-[1rem] font-medium leading-relaxed text-[#E4ECE0]">{INVITATION_DATA.venueShort}</p>
            </>
          }
        />

        <main className="relative mx-auto w-full max-w-[430px] overflow-x-clip bg-[#0B1912] shadow-[0_0_95px_rgba(0,0,0,0.92)] lg:border-x lg:border-[#C8A96A]/22">
          <ParallaxHero ready={isHeroRevealed} />
          <OpeningQuoteSection />
          <BrideGroomSection />
          <LoveStorySection />
          <EventSection />
          <HorizontalGallery />
          {/* <DresscodeSection /> */}
          <ClosingSection guestName={guestName} />
        </main>

        <EditorialSidePanel
          side="right"
          bgSrc="/assets/ref/katsudoto/bg-pp.png"
          floralSrc="/assets/ref/katsudoto/Orn-12.png"
          floralClass="animate-sway-right pointer-events-none absolute -top-6 -right-8 h-auto w-28 opacity-65 min-[1400px]:-right-4 min-[1400px]:w-36"
          topLabel="Kepada Yth. Tamu Undangan"
          topTitle={guestName}
          topTitleItalic
          roleLabel="The Bride"
          shortName={INVITATION_DATA.couple.brideShort}
          fullName={INVITATION_DATA.couple.brideFull}
          photoSrc="/photos/bride.webp"
          slideIndex={1}
          onOpenPhoto={handleOpenSidePhoto}
          footerSlot={
            <>
              <p className="font-cormorant text-[0.9375rem] font-semibold tracking-[0.18em] uppercase text-[#DFC896] tabular-nums">12 Desember 2026</p>
              <p className="font-eb text-[0.9375rem] leading-snug text-[#E4ECE0] tabular-nums">Akad 08.30 WIB &bull; Resepsi 11.30 WIB</p>
            </>
          }
        />
      </div>

      {isOpened ? <MusicPlayer isPlaying={isPlaying} onToggle={toggleAudio} /> : null}
    </>
  );
}

export function InvitationClient({ guestName }: InvitationClientProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = useCallback(() => {
    audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [playAudio]);

  return (
    <SmoothScrollProvider locked={!isOpened} paused={isLightboxOpen}>
      <audio ref={audioRef} src={INVITATION_DATA.audioSrc} loop preload="none" />
      <PhotoLightboxProvider onOpenChange={setIsLightboxOpen}>
        <InvitationContent
          guestName={guestName}
          isOpened={isOpened}
          isHeroRevealed={isHeroRevealed}
          isPlaying={isPlaying}
          startAudio={playAudio}
          toggleAudio={toggleAudio}
          onRevealStart={() => setIsHeroRevealed(true)}
          onOpened={() => {
            setIsHeroRevealed(true);
            setIsOpened(true);
          }}
        />
      </PhotoLightboxProvider>
    </SmoothScrollProvider>
  );
}
