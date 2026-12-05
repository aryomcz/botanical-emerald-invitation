"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl, INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { ActionButton } from "@/components/ui/ActionButton";
import { LaceDivider } from "@/components/ui/LaceDivider";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): CountdownState {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnits({ targetIso }: { targetIso: string }) {
  const [timeLeft, setTimeLeft] = useState<CountdownState | null>(null);

  useEffect(() => {
    const initialTick = window.setTimeout(() => {
      setTimeLeft(getTimeLeft(targetIso));
    }, 0);
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetIso));
    }, 1000);
    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(timer);
    };
  }, [targetIso]);

  const units = [
    { label: "Hari", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Jam", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Menit", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Detik", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div className="mx-auto mt-5 grid max-w-[184px] grid-cols-2 gap-x-6 gap-y-4">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <p className="font-instrument text-[2.35rem] leading-none tabular-nums text-[#17271D]">
            {u.value}
          </p>
          <p className="font-cormorant mt-1 text-[0.875rem] font-semibold tracking-[0.08em] text-[#5C4724]">
            {u.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function EventSection() {
  const googleCalendarUrl = buildGoogleCalendarUrl();

  return (
    <BotanicalSection id="acara" variant="velvet" topFade bottomFade className="py-16 pb-24">
      {/* Top-Left Section Botanical Corner */}
      <div aria-hidden="true" className="pointer-events-none absolute top-2 -left-6 z-[2] w-28">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.8} distance={20}>
          <div className="relative">
            <Image
              src="/assets/florals/amaranthus-hanging-green.webp"
              alt=""
              width={564}
              height={848}
              sizes="80px"
              className="animate-goyang h-auto w-20 opacity-45"
            />
            <Image
              src="/assets/florals/gypsophila-spray-white.webp"
              alt=""
              width={409}
              height={656}
              sizes="80px"
              className="animate-sway-left absolute top-2 left-8 rotate-180 h-auto w-20 opacity-65"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Top-Right Section Botanical Corner */}
      <div aria-hidden="true" className="pointer-events-none absolute top-2 -right-6 z-[2] w-28">
        <MotionReveal preset="fade-down" delay={0.04} duration={0.8} distance={20}>
          <div className="relative">
            <div className="ml-auto w-20 -scale-x-100">
              <Image
                src="/assets/florals/amaranthus-hanging-green.webp"
                alt=""
                width={564}
                height={848}
                sizes="80px"
                className="animate-goyang h-auto w-full opacity-45"
              />
            </div>
            <Image
              src="/assets/florals/orchid-cascade-white.webp"
              alt=""
              width={512}
              height={636}
              sizes="72px"
              className="animate-goyang absolute top-1 right-3 h-auto w-18 opacity-75"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Left Section Botanical Corner */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-5 -left-6 z-[2] w-32">
        <MotionReveal preset="fade-up" delay={0.1} duration={0.8} distance={20}>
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
              className="absolute -bottom-1 left-2 h-auto w-16 opacity-80 drop-shadow-[0_6px_12px_rgba(4,10,7,0.5)]"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Bottom-Right Section Botanical Corner */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-5 z-[2] w-32">
        <MotionReveal preset="fade-up" delay={0.1} duration={0.8} distance={20}>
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
                className="h-auto w-full opacity-80 drop-shadow-[0_6px_12px_rgba(4,10,7,0.5)]"
              />
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Section Header with Story Thread Bridge */}
      <div className="relative z-10 text-center">
        <MotionReveal preset="fade-up" delay={0.06} duration={0.8} distance={18}>
          <div className="mb-4 flex flex-col items-center gap-2.5">
            <span aria-hidden="true" className="h-8 w-px bg-gradient-to-b from-transparent to-[#C8A96A]/65" />
            <p className="font-cormorant text-[0.9rem] italic text-[#B9C4B0]">
              Muara dari setiap langkah dan doa kami
            </p>
          </div>
          <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
            Save Our Date
          </p>
          <h2 className="section-heading mt-1 text-[#F6EEDC]">Waktu &amp; Tempat Acara</h2>
          <p className="body-copy mx-auto mt-2.5 max-w-[36ch] text-[#B9C4B0]">
            {INVITATION_DATA.dateDisplay} di {INVITATION_DATA.venueShort}
          </p>
        </MotionReveal>
      </div>

      {/* Ornate Botanical Baroque Countdown Showcase Card */}
      <div className="relative z-10 mt-8">
        <MotionReveal preset="fade-up" delay={0.12} duration={0.85} distance={24}>
          <div className="deckled-paper relative overflow-hidden rounded-2xl border border-[#C8A96A]/65 px-5 pt-14 pb-12 text-center text-[#17271D] shadow-[0_22px_50px_rgba(4,10,7,0.6)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C8A96A]/40"
            />

            {/* Antique Gold Baroque Scrollwork Arch */}
            <Image
              src="/assets/ornaments/baroque-arch-gold.webp"
              alt=""
              width={900}
              height={502}
              aria-hidden="true"
              sizes="390px"
              className="pointer-events-none absolute inset-x-1 top-1 z-[2] h-auto w-[calc(100%-8px)] object-contain opacity-95"
            />

            {/* Symmetrical Left Botanical Garden */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-6 z-[3] w-28">
              <MotionReveal preset="fade-left" delay={0.2} duration={0.85} distance={20} className="relative h-full w-full">
                <div className="absolute top-6 left-1 w-20 rotate-[6deg]">
                  <Image
                    src="/assets/florals/larkspur-stem-white.webp"
                    alt=""
                    width={620}
                    height={928}
                    sizes="80px"
                    className="h-auto w-full opacity-95"
                  />
                </div>
                <div className="absolute bottom-8 left-0 w-20 rotate-[8deg]">
                  <Image
                    src="/assets/florals/calla-leaf-bouquet.webp"
                    alt=""
                    width={364}
                    height={676}
                    sizes="80px"
                    className="animate-sway-left h-auto w-full drop-shadow-[0_8px_14px_rgba(23,39,29,0.18)]"
                  />
                </div>
                <Image
                  src="/assets/florals/dahlia-cluster-ivory.webp"
                  alt=""
                  width={696}
                  height={328}
                  sizes="128px"
                  className="absolute -bottom-4 -left-4 h-auto w-32 drop-shadow-[0_8px_14px_rgba(23,39,29,0.2)]"
                />
              </MotionReveal>
            </div>

            {/* Symmetrical Right Botanical Garden (mirrored) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -right-6 z-[3] w-28">
              <MotionReveal preset="fade-right" delay={0.2} duration={0.85} distance={20} className="relative h-full w-full">
                <div className="absolute top-6 right-1 w-20 -scale-x-100 -rotate-[6deg]">
                  <Image
                    src="/assets/florals/larkspur-stem-white.webp"
                    alt=""
                    width={620}
                    height={928}
                    sizes="80px"
                    className="h-auto w-full opacity-95"
                  />
                </div>
                <div className="absolute right-0 bottom-8 w-20 -scale-x-100 -rotate-[8deg]">
                  <Image
                    src="/assets/florals/calla-leaf-bouquet.webp"
                    alt=""
                    width={364}
                    height={676}
                    sizes="80px"
                    className="animate-sway-right h-auto w-full drop-shadow-[0_8px_14px_rgba(23,39,29,0.18)]"
                  />
                </div>
                <div className="absolute -right-4 -bottom-4 w-32 -scale-x-100">
                  <Image
                    src="/assets/florals/dahlia-cluster-ivory.webp"
                    alt=""
                    width={696}
                    height={328}
                    sizes="128px"
                    className="h-auto w-full drop-shadow-[0_8px_14px_rgba(23,39,29,0.2)]"
                  />
                </div>
              </MotionReveal>
            </div>

            {/* Center Countdown Typography + 2x2 Grid + Calendar CTA */}
            <div className="relative z-10 mx-auto max-w-[235px] pt-3">
              <h3 className="font-exmouth text-[2.65rem] leading-[1.02] text-[#6E5223]">
                Hari Yang Ditunggu
              </h3>

              <CountdownUnits targetIso={INVITATION_DATA.dateISO} />

              <div className="mx-auto mt-6 max-w-[232px]">
                <ActionButton
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                  className="w-full justify-center px-5 py-2.5 text-[0.84rem] whitespace-nowrap"
                >
                  <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tambah ke Kalender</span>
                </ActionButton>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Flush Petite-Lace Framed Schedule & Venue Card */}
      <div className="relative z-10 mt-11">
        <MotionReveal preset="fade-up" delay={0.1} duration={0.85} distance={24}>
          <div className="relative mx-auto w-[calc(100%-16px)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[13px] z-20 drop-shadow-[0_10px_20px_rgba(0,0,0,0.42)]"
              style={{
                borderStyle: "solid",
                borderWidth: "20px",
                borderImageSource: 'url("/assets/ornaments/lace-border-frame.webp")',
                borderImageSlice: "96 96 96 96",
                borderImageRepeat: "round",
              }}
            />

            <div className="deckled-paper relative z-10 rounded-[10px] px-6 py-9 text-center text-[#17271D]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-[6px] border border-[#C8A96A]/45"
              />

              <LaceDivider variant="filigree" tone="dark" className="mt-0 mb-5" />

              <div className="relative z-10 space-y-8">
                {INVITATION_DATA.events.map((ev, index) => (
                  <MotionReveal
                    key={ev.id}
                    preset="fade-up"
                    delay={0.08}
                    duration={0.75}
                    distance={16}
                  >
                    <div className={index === 1 ? "border-t border-[#C8A96A]/40 pt-7" : ""}>
                      <p className="font-cormorant text-[11px] font-bold tracking-[0.26em] uppercase text-[#8E6F36]">
                        {ev.dateLabel}
                      </p>
                      <h3 className="font-instrument mt-1 text-[1.75rem] leading-tight text-[#17271D]">
                        {ev.title}
                      </h3>
                      <p className="font-cormorant mt-1.5 text-base font-semibold text-[#1E3A2F]">
                        {ev.timeLabel}
                      </p>
                      <p className="body-copy mt-3 font-medium text-[#17271D]">{ev.venue}</p>
                      <p className="meta-copy mt-1 text-[#465747]">{ev.address}</p>
                    </div>
                  </MotionReveal>
                ))}
              </div>

              {/* Vintage Gold-Framed Embedded Location Map + Primary CTA */}
              <MotionReveal preset="fade-up" delay={0.12} duration={0.75} distance={16}>
                <div className="relative z-10 mt-8 overflow-hidden rounded-md border border-[#C8A96A]/65 bg-[#12261D]/8 p-1.5">
                  <div className="flex items-center justify-between px-2 py-1.5 text-left">
                    <span className="font-cormorant text-[11px] font-bold tracking-[0.2em] uppercase text-[#6D5A35]">
                      Peta Lokasi Acara
                    </span>
                    <span className="font-eb text-xs text-[#465747]">Senayan, Jakarta</span>
                  </div>
                  <div className="overflow-hidden rounded-sm border border-[#C8A96A]/45 bg-[#EAE4D7]">
                    <iframe
                      title="Peta Lokasi Plataran Hutan Kota Jakarta"
                      src={INVITATION_DATA.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="h-48 w-full border-0"
                    />
                  </div>
                </div>

                <div className="relative z-10 mt-7 flex flex-col items-center border-t border-[#C8A96A]/35 pt-7">
                  <ActionButton
                    href={INVITATION_DATA.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="emerald"
                    className="w-full justify-center"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Google Maps</span>
                  </ActionButton>
                </div>
              </MotionReveal>
            </div>
          </div>
        </MotionReveal>

        {/* Delicate bottom center floral clasp */}
        <MotionReveal preset="fade-up" delay={0.1} duration={0.75} distance={14}>
          <div aria-hidden="true" className="pointer-events-none relative mx-auto -mt-2 h-16 w-44 opacity-90">
            <Image
              src="/assets/florals/dahlia-cluster-ivory.webp"
              alt=""
              fill
              sizes="176px"
              className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
            />
          </div>
        </MotionReveal>
      </div>
    </BotanicalSection>
  );
}
