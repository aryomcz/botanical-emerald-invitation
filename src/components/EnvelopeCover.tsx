"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CornerRightDown, Expand, MailOpen, Minimize2 } from "lucide-react";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { usePhotoLightbox } from "@/components/PhotoLightboxProvider";

gsap.registerPlugin(useGSAP);

interface EnvelopeCoverProps {
  guestName: string;
  onStartAudio: () => void;
  onRevealStart?: () => void;
  onOpened: () => void;
}

const POCKET_PHOTOS = INVITATION_DATA.cover.photos;

const POSE_TARGETS = {
  idle: {
    assembly: { y: 0 },
    polaroid: { x: -40, y: 6, scale: 0.74, rotation: -8.5 },
    hint: { autoAlpha: 1, y: 0 },
    centerFlora: { x: 0, y: 0, rotation: 0, scale: 1 },
    rightFlora: { x: 0, y: 0, rotation: 0 },
    leftFlora: { x: 0, y: 0, rotation: 0 },
    card: { x: 0, y: 0, rotation: 0 },
    frontCluster: { x: 0, y: 0, rotation: 0 },
  },
  expanded: {
    assembly: { y: 22 },
    polaroid: { x: 0, y: -44, scale: 1, rotation: 0 },
    hint: { autoAlpha: 0, y: -8 },
    centerFlora: { x: 28, y: 30, rotation: 10, scale: 0.9 },
    rightFlora: { x: 22, y: -12, rotation: 12 },
    leftFlora: { x: -22, y: -10, rotation: -12 },
    card: { x: 6, y: 6, rotation: 1.8 },
    frontCluster: { x: 0, y: 4, rotation: -1.2 },
  },
} as const;

type PoseSlot = keyof typeof POSE_TARGETS.idle;

const ICON_BTN_CLASS =
  "absolute top-3.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DFC896]/70 bg-[#0B1912]/80 text-[#F6EEDC] shadow-md backdrop-blur-xs transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]";

export function EnvelopeCover({
  guestName,
  onStartAudio,
  onRevealStart,
  onOpened,
}: EnvelopeCoverProps) {
  const { openLightbox } = usePhotoLightbox();
  const overlayRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const assemblyRef = useRef<HTMLDivElement>(null);
  const backPocketRef = useRef<HTMLImageElement>(null);
  const frontPocketRef = useRef<HTMLImageElement>(null);
  const polaroidRef = useRef<HTMLDivElement>(null);
  const photoInnerRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);
  const centerFloraRef = useRef<HTMLDivElement>(null);
  const leftFloraRef = useRef<HTMLDivElement>(null);
  const rightFloraRef = useRef<HTMLDivElement>(null);
  const frontClusterRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);

  const isExpandedRef = useRef(false);
  const isCardHoveredRef = useRef(false);
  const [isPhotoExpanded, setIsPhotoExpanded] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const currentPhoto = POCKET_PHOTOS[photoIndex] ?? POCKET_PHOTOS[0];

  function getSlotRefs(): Record<PoseSlot, HTMLElement | null> {
    return {
      assembly: assemblyRef.current,
      polaroid: polaroidRef.current,
      hint: hintRef.current,
      centerFlora: centerFloraRef.current,
      rightFlora: rightFloraRef.current,
      leftFlora: leftFloraRef.current,
      card: cardRef.current,
      frontCluster: frontClusterRef.current,
    };
  }

  function applyPose(expand: boolean, animate: boolean) {
    const pose = expand ? POSE_TARGETS.expanded : POSE_TARGETS.idle;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slots = getSlotRefs();

    (Object.keys(slots) as PoseSlot[]).forEach((key) => {
      const el = slots[key];
      if (!el) return;
      if (!animate) {
        gsap.set(el, pose[key]);
        return;
      }
      gsap.to(el, {
        ...pose[key],
        duration: reduced ? 0.01 : key === "hint" ? 0.35 : 0.92,
        ease: key === "hint" ? "power2.out" : "power3.out",
        overwrite: "auto",
      });
    });
  }

  function settleIntroTimeline() {
    introTlRef.current?.progress(1).kill();
    introTlRef.current = null;
  }

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      applyPose(false, false);
      if (reduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out", overwrite: "auto" } });
      introTlRef.current = tl;

      const entranceSteps: Array<[HTMLElement | null, gsap.TweenVars, gsap.TweenVars, number]> = [
        [headerRef.current, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.04],
        [backPocketRef.current, { autoAlpha: 0, y: 18, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.65 }, 0.1],
        [frontPocketRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.18],
        [
          centerFloraRef.current,
          { autoAlpha: 0, y: 20, scale: 0.9, rotation: -3 },
          { ...POSE_TARGETS.idle.centerFlora, autoAlpha: 1, duration: 0.7 },
          0.24,
        ],
        [
          leftFloraRef.current,
          { autoAlpha: 0, x: 14, y: 18, scale: 0.88, rotation: 6 },
          { ...POSE_TARGETS.idle.leftFlora, autoAlpha: 1, duration: 0.68 },
          0.3,
        ],
        [
          rightFloraRef.current,
          { autoAlpha: 0, x: -14, y: 18, scale: 0.88, rotation: -6 },
          { ...POSE_TARGETS.idle.rightFlora, autoAlpha: 1, duration: 0.68 },
          0.34,
        ],
        [
          polaroidRef.current,
          {
            autoAlpha: 0,
            x: POSE_TARGETS.idle.polaroid.x,
            y: POSE_TARGETS.idle.polaroid.y + 16,
            scale: 0.71,
            rotation: POSE_TARGETS.idle.polaroid.rotation,
          },
          { ...POSE_TARGETS.idle.polaroid, autoAlpha: 1, duration: 0.7 },
          0.38,
        ],
        [
          cardRef.current,
          { autoAlpha: 0, y: 20, rotation: 3 },
          { ...POSE_TARGETS.idle.card, autoAlpha: 1, duration: 0.65 },
          0.46,
        ],
        [footerRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.5],
        [
          frontClusterRef.current,
          { autoAlpha: 0, y: 12, scale: 0.92 },
          { ...POSE_TARGETS.idle.frontCluster, autoAlpha: 1, duration: 0.6 },
          0.54,
        ],
        [
          sealRef.current,
          { autoAlpha: 0, scale: 0.76, rotation: -12 },
          { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.56, ease: "back.out(1.4)", clearProps: "transform" },
          0.6,
        ],
        [hintRef.current, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0.78],
      ];

      for (const [el, fromVars, toVars, at] of entranceSteps) {
        if (el) tl.fromTo(el, fromVars, toVars, at);
      }
    },
    { scope: overlayRef }
  );

  function toggleExpand(expand: boolean) {
    settleIntroTimeline();
    isExpandedRef.current = expand;
    setIsPhotoExpanded(expand);
    applyPose(expand, true);
  }

  function handlePolaroidClick() {
    if (isOpening) return;
    if (!isExpandedRef.current) {
      toggleExpand(true);
      return;
    }
    setPhotoIndex((prev) => (prev + 1) % POCKET_PHOTOS.length);
    if (photoInnerRef.current) {
      gsap.fromTo(
        photoInnerRef.current,
        { opacity: 0.35, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out", overwrite: "auto" }
      );
    }
  }

  function hoverSlot(
    el: HTMLElement | null,
    key: PoseSlot,
    entering: boolean,
    delta: { x?: number; y?: number; rotation: number }
  ) {
    if (isOpening || !el) return;
    const base = (isExpandedRef.current ? POSE_TARGETS.expanded : POSE_TARGETS.idle)[key];
    const baseX = "x" in base ? base.x : 0;
    const baseRot = "rotation" in base ? base.rotation : 0;
    gsap.to(el, {
      x: entering ? baseX + (delta.x ?? 0) : baseX,
      y: entering ? base.y + (delta.y ?? 0) : base.y,
      rotation: entering ? baseRot + delta.rotation : baseRot,
      duration: 0.42,
      ease: "sine.out",
      overwrite: "auto",
    });
  }

  function setCardLift(entering: boolean) {
    isCardHoveredRef.current = entering;
    hoverSlot(cardRef.current, "card", entering, { y: -26, rotation: 2 });
  }

  function handleOpenInvitation() {
    if (isOpening) return;
    settleIntroTimeline();
    setIsOpening(true);
    onStartAudio();

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !overlayRef.current) {
      onRevealStart?.();
      onOpened();
      return;
    }

    isExpandedRef.current = true;
    setIsPhotoExpanded(true);

    const tl = gsap.timeline({ onComplete: onOpened });
    tl.call(() => onRevealStart?.(), [], 0.92);
    const exitSteps: Array<[HTMLElement | null, gsap.TweenVars, number]> = [
      [sealRef.current, { scale: 1.24, rotation: 16, opacity: 0, duration: 0.42, ease: "power2.out" }, 0],
      [polaroidRef.current, { x: 0, y: -76, scale: 1, rotation: 0, duration: 0.55, ease: "power2.out" }, 0.04],
      [leftFloraRef.current, { x: -34, y: -16, rotation: -14, opacity: 0.2, duration: 0.5, ease: "power2.inOut" }, 0.1],
      [rightFloraRef.current, { x: 34, y: -18, rotation: 14, opacity: 0.2, duration: 0.5, ease: "power2.inOut" }, 0.1],
      [cardRef.current, { y: -26, opacity: 0.9, duration: 0.48, ease: "power2.out" }, 0.15],
      [overlayRef.current, { yPercent: -104, opacity: 0, duration: 1.05, ease: "power3.inOut" }, 0.34],
    ];
    for (const [el, vars, at] of exitSteps) {
      if (el) tl.to(el, vars, at);
    }
  }

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Sampul Undangan Pernikahan ${INVITATION_DATA.couple.shortNames}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E09]/82 backdrop-blur-xs"
    >
      <div className="bv-velvet relative flex h-dvh w-full max-w-[430px] flex-col items-center justify-between overflow-hidden px-5 py-7 shadow-[0_0_95px_rgba(0,0,0,0.95)] lg:border-x lg:border-[#C8A96A]/25">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-28 mix-blend-soft-light"
          style={{ maskImage: "linear-gradient(to bottom, black 35%, transparent 100%)" }}
        >
          <Image src="/assets/ref/katsudoto/bg-cv.png" alt="" fill sizes="430px" priority className="object-cover object-top" />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#C8A96A]/22" />

        <header ref={headerRef} className="relative z-10 flex flex-col items-center pt-1 text-center">
          <p className="font-cormorant text-[11px] tracking-[0.34em] uppercase text-[#C8A96A]">The Wedding Of</p>
          <h1 className="font-exmouth mt-1 text-[3.25rem] leading-[0.95] text-[#F6EEDC] drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
            {INVITATION_DATA.couple.brideShort}
            <span className="font-instrument mx-2 text-3xl italic text-[#C8A96A]">&amp;</span>
            {INVITATION_DATA.couple.groomShort}
          </h1>
          <p className="font-cormorant mt-1.5 text-xs tracking-[0.26em] uppercase text-[#B9C4B0]">
            {INVITATION_DATA.dateDisplay}
          </p>
        </header>

        {/* Full-Width Emerald Velvet Pocket Assembly matching 600x632 flap aspect */}
        <div ref={assemblyRef} className="relative z-20 my-auto flex w-full max-w-[316px] flex-col items-center will-change-transform">
          <div className="relative aspect-[600/632] w-full">
            {/* Layer 1 (z-10): Back Emerald Velvet Flap with Engraved Botanical Liner */}
            <Image
              ref={backPocketRef}
              src="/assets/ornaments/pocket-emerald-back.webp"
              alt=""
              width={600}
              height={632}
              priority
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.68)]"
            />

            {/* Layer 2 (z-15..z-16): Stemless & Buried-Stem Inner Pocket Florals */}
            <div
              ref={centerFloraRef}
              onMouseEnter={(e) => hoverSlot(e.currentTarget, "centerFlora", true, { y: -4, rotation: 2.2 })}
              onMouseLeave={(e) => hoverSlot(e.currentTarget, "centerFlora", false, { rotation: 0 })}
              className="absolute bottom-[36%] left-[29%] z-15 w-[42%] cursor-pointer will-change-transform"
            >
              <div className="relative">
                <Image src="/assets/ref/katsudoto/Orn-19.png" alt="" width={580} height={908} className="animate-sway-center h-auto w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]" />
                <Image src="/assets/ref/katsudoto/Orn-15.png" alt="" width={388} height={492} aria-hidden="true" className="pointer-events-none absolute right-[-14%] bottom-[8%] w-[64%] drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]" />
              </div>
            </div>

            <div
              ref={leftFloraRef}
              onMouseEnter={(e) => hoverSlot(e.currentTarget, "leftFlora", true, { x: -4, y: -4, rotation: -2.5 })}
              onMouseLeave={(e) => hoverSlot(e.currentTarget, "leftFlora", false, { rotation: 0 })}
              className="absolute bottom-[45%] left-[2%] z-16 w-[36%] cursor-pointer will-change-transform"
            >
              <Image src="/assets/florals/pinterest-ivory-peony-blooms.webp" alt="" width={680} height={680} className="animate-sway-left h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.48)]" />
            </div>

            <div
              ref={rightFloraRef}
              onMouseEnter={(e) => hoverSlot(e.currentTarget, "rightFlora", true, { x: 4, y: -4, rotation: 2.5 })}
              onMouseLeave={(e) => hoverSlot(e.currentTarget, "rightFlora", false, { rotation: 0 })}
              className="absolute right-[1%] bottom-[50%] z-16 w-[38%] cursor-pointer will-change-transform"
            >
              <div className="relative">
                <Image src="/assets/ref/katsudoto/Orn-13.png" alt="" width={304} height={544} className="animate-sway-right ml-auto h-auto w-[68%] drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" />
                <Image src="/assets/florals/pinterest-white-orchid-blooms.webp" alt="" width={680} height={420} aria-hidden="true" className="pointer-events-none absolute -right-[4%] -bottom-[14%] w-[88%] drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" />
              </div>
            </div>

            {/* Subtle Hint Label pointing at Hero Polaroid */}
            <div ref={hintRef} aria-hidden="true" className="pointer-events-none absolute top-[11%] -left-[4%] z-26 will-change-transform">
              <span className="animate-sway-center inline-flex items-center gap-1 font-cormorant text-[13px] font-medium italic tracking-wide text-[#F6EEDC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                <span>Click to see details</span>
                <CornerRightDown className="mt-1 h-3.5 w-3.5 text-[#DFC896]" aria-hidden="true" />
              </span>
            </div>

            {/* Layer 3 (z-20): Larger Hero Polaroid Card Inside Pocket */}
            <div
              ref={polaroidRef}
              onMouseEnter={() => hoverSlot(polaroidRef.current, "polaroid", true, { y: -7, rotation: isExpandedRef.current ? 0 : 1.5 })}
              onMouseLeave={() => hoverSlot(polaroidRef.current, "polaroid", false, { rotation: 0 })}
              className="absolute top-[4%] left-[16%] z-20 w-[68%] [transform:translate(-40px,6px)_scale(0.74)_rotate(-8.5deg)] bg-[#FBF7EE] p-2.5 pb-6 shadow-[0_24px_48px_rgba(0,0,0,0.68)] ring-1 ring-[#C8A96A]/45 will-change-transform"
            >
              <button
                type="button"
                onClick={handlePolaroidClick}
                aria-label={isPhotoExpanded ? `Ganti foto pratinjau (${photoIndex + 1} dari ${POCKET_PHOTOS.length})` : "Klik kartu foto untuk melihat lebih jelas"}
                aria-pressed={isPhotoExpanded}
                className="group block w-full cursor-pointer text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
              >
                <div ref={photoInnerRef} className="relative aspect-[3/4] w-full overflow-hidden bg-[#132B20]">
                  <Image src={currentPhoto.src} alt={currentPhoto.alt} fill sizes="(max-width: 430px) 68vw, 240px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  {isPhotoExpanded ? (
                    <span className="font-cormorant absolute top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#DFC896]/60 bg-[#0B1912]/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase text-[#F6EEDC] backdrop-blur-xs">
                      {photoIndex + 1}/{POCKET_PHOTOS.length} &bull; Klik foto
                    </span>
                  ) : null}
                </div>
                <p className="font-exmouth mt-2 text-center text-xl leading-none text-[#27382C]">{currentPhoto.title}</p>
              </button>

              {isPhotoExpanded ? (
                <>
                  <button type="button" onClick={() => toggleExpand(false)} aria-label="Masukkan kembali foto ke amplop" className={`${ICON_BTN_CLASS} left-3.5`}>
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => openLightbox(POCKET_PHOTOS, photoIndex)} aria-label="Perbesar foto pratinjau" className={`${ICON_BTN_CLASS} right-3.5`}>
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Layer 4 (z-24): Sleek Compact Save-the-Date Card (Smaller than Polaroid, Tucked in Full-Width Pocket) */}
            <button
              ref={cardRef}
              type="button"
              onMouseEnter={() => setCardLift(true)}
              onMouseLeave={() => setCardLift(false)}
              onFocus={() => setCardLift(true)}
              onBlur={() => setCardLift(false)}
              onClick={() => setCardLift(!isCardHoveredRef.current)}
              aria-label={`Kartu Save the Date ${INVITATION_DATA.dateDisplay}`}
              className="deckled-paper absolute right-[6%] bottom-[30%] z-24 flex h-[36%] w-[41%] cursor-pointer flex-col items-center justify-start rounded-t-xl border border-[#C8A96A]/65 px-2.5 pt-2.5 text-center shadow-[0_14px_28px_rgba(0,0,0,0.45)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
            >
              <Image src="/assets/ref/katsudoto/Orn-03.png" alt="" width={28} height={14} aria-hidden="true" className="opacity-55 invert" />
              <span className="font-cormorant mt-0.5 text-[9px] font-bold tracking-[0.22em] uppercase text-[#7A5C25]">Save the Date</span>
              <span className="font-instrument mt-0.5 text-[1.15rem] leading-none text-[#17271D]">{INVITATION_DATA.cover.dateCompact}</span>
              <span className="my-1.5 h-px w-8 bg-[#C8A96A]/65" />
              <span className="font-cormorant text-[10px] font-semibold leading-tight text-[#355244]">{INVITATION_DATA.cover.timeBrief}</span>
              <span className="font-eb text-[9px] leading-tight text-[#5C6B5B]">{INVITATION_DATA.cover.venueBrief}</span>
            </button>

            {/* Layer 5 (z-30): Full-Width Velvet Emerald Front Pocket */}
            <Image
              ref={frontPocketRef}
              src="/assets/ornaments/pocket-emerald-front.webp"
              alt=""
              width={600}
              height={422}
              priority
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-auto w-full drop-shadow-[0_-6px_16px_rgba(0,0,0,0.45)]"
            />

            {/* Layer 6 (z-34): Refined Stemless Blossom & Pearls Under Centered Wax Seal */}
            <div
              ref={frontClusterRef}
              onMouseEnter={(e) => hoverSlot(e.currentTarget, "frontCluster", true, { y: -3, rotation: 1.5 })}
              onMouseLeave={(e) => hoverSlot(e.currentTarget, "frontCluster", false, { rotation: 0 })}
              className="pointer-events-auto absolute right-[20%] bottom-[12%] left-[24%] z-34 h-[26%] cursor-pointer will-change-transform"
            >
              <Image src="/assets/ref/katsudoto/Orn-17.png" alt="" width={752} height={512} aria-hidden="true" className="pointer-events-none absolute right-[4%] bottom-[2%] w-[54%] rotate-[6deg] opacity-90 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" />
              <Image src="/assets/ref/katsudoto/Orn-14.png" alt="" width={360} height={360} aria-hidden="true" className="pointer-events-none absolute bottom-[28%] left-[12%] w-[32%] -rotate-[12deg] drop-shadow-[0_10px_18px_rgba(0,0,0,0.48)]" />
            </div>

            {/* Layer 7 (z-40): Gold Wax Seal Centered on Velvet V-Apex */}
            <button
              ref={sealRef}
              type="button"
              onClick={handleOpenInvitation}
              aria-label="Klik segel lilin untuk membuka undangan"
              className="group absolute bottom-[29%] left-1/2 z-40 -translate-x-1/2 translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 hover:scale-108 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC896]"
            >
              <span aria-hidden="true" className="absolute -inset-2 rounded-full border border-[#DFC896]/55 opacity-75 transition-transform duration-500 group-hover:scale-115" />
              <Image src="/assets/ornaments/wax-seal-gold.webp" alt="Segel lilin emas" width={64} height={64} priority className="h-14 w-14 rounded-full object-cover shadow-[0_12px_26px_rgba(0,0,0,0.78)]" />
            </button>
          </div>
        </div>

        <footer ref={footerRef} className="relative z-20 flex w-full flex-col items-center gap-2.5 pb-1 text-center">
          <div className="mb-0.5 flex flex-col items-center">
            <p className="font-cormorant text-[10px] tracking-[0.26em] uppercase text-[#B9C4B0]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
            <p className="font-instrument mt-0.5 max-w-[300px] text-[1.4rem] leading-tight italic text-[#F6EEDC]">{guestName}</p>
          </div>

          <button
            type="button"
            onClick={handleOpenInvitation}
            disabled={isOpening}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#DFC896]/70 bg-gradient-to-b from-[#DFC896] to-[#C8A96A] px-7 py-2.5 font-cormorant text-xs font-bold tracking-[0.24em] uppercase text-[#102017] shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-[transform,filter] duration-200 hover:brightness-108 active:scale-[0.98] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC896]"
          >
            <MailOpen className="h-4 w-4" aria-hidden="true" />
            <span>{isOpening ? "Membuka Undangan..." : "Open Invitation"}</span>
          </button>

          {/* <p className="inline-flex items-center gap-1.5 font-cormorant text-[11px] tracking-[0.16em] text-[#B9C4B0]/90">
            <Sparkles className="h-3 w-3 text-[#C8A96A]" aria-hidden="true" />
            <span>
              {isPhotoExpanded
                ? "Klik foto lagi untuk berganti, atau tekan segel emas untuk masuk"
                : "Sentuh bunga & kartu, atau klik foto / segel emas"}
            </span>
          </p> */}
        </footer>
      </div>
    </div>
  );
}
