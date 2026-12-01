"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarPlus, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl, INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { ActionButton } from "@/components/ui/ActionButton";
import { LaceDivider } from "@/components/ui/LaceDivider";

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

export function EventSection() {
  const [timeLeft, setTimeLeft] = useState<CountdownState | null>(null);

  useEffect(() => {
    const initialTick = window.setTimeout(() => {
      setTimeLeft(getTimeLeft(INVITATION_DATA.dateISO));
    }, 0);
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(INVITATION_DATA.dateISO));
    }, 1000);
    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Hari", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Jam", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Menit", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Detik", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  const googleCalendarUrl = buildGoogleCalendarUrl();

  return (
    <BotanicalSection id="acara" variant="velvet" className="py-16">
      <div className="text-center">
        <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
          Save Our Date
        </p>
        <h2 className="section-heading mt-1 text-[#F6EEDC]">Waktu &amp; Tempat Acara</h2>
        <p className="body-copy mx-auto mt-2.5 max-w-[36ch] text-[#B9C4B0]">
          {INVITATION_DATA.dateDisplay} di {INVITATION_DATA.venueShort}
        </p>
      </div>

      {/* Live Countdown with tabular-nums */}
      <div className="mx-auto mt-8 grid grid-cols-4 gap-2.5">
        {units.map((u) => (
          <div
            key={u.label}
            className="border-y border-[#C8A96A]/45 bg-[#132B20]/75 px-2 py-3.5 text-center shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
          >
            <p className="font-instrument text-[2rem] leading-none tabular-nums text-[#DFC896]">
              {u.value}
            </p>
            <p className="font-cormorant mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#B9C4B0]">
              {u.label}
            </p>
          </div>
        ))}
      </div>

      {/* Crocheted Lace Framed Ivory Schedule Card + Map Embed Frame */}
      <div className="relative mx-auto mt-10 w-full px-3 py-5">
        <Image
          src="/assets/ref/owlink/a0be78f0-a747-11f1-9c5a-bb60aecbb6e7.png"
          alt=""
          fill
          aria-hidden="true"
          sizes="400px"
          className="pointer-events-none z-20 object-fill drop-shadow-[0_16px_30px_rgba(0,0,0,0.55)]"
        />

        <div className="deckled-paper relative z-10 rounded-lg px-6 py-9 text-center text-[#17271D]">
          <LaceDivider variant="filigree" className="mt-0 mb-5" />

          <div className="space-y-8">
            {INVITATION_DATA.events.map((ev, index) => (
              <div
                key={ev.id}
                className={index === 1 ? "border-t border-[#C8A96A]/40 pt-7" : ""}
              >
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
            ))}
          </div>

          {/* Vintage Gold-Framed Embedded Location Map */}
          <div className="mt-8 overflow-hidden rounded-md border border-[#C8A96A]/65 bg-[#12261D]/8 p-1.5 shadow-inner">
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

          {/* CTA Actions: Direct Google Maps & Google Calendar */}
          <div className="mt-7 flex flex-col items-center gap-3.5 border-t border-[#C8A96A]/35 pt-7">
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

            <ActionButton
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              className="w-full justify-center"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Simpan ke Google Calendar</span>
            </ActionButton>
          </div>
        </div>
      </div>

      {/* Floral bottom bouquet accent */}
      <div aria-hidden="true" className="pointer-events-none relative mx-auto -mt-3 h-20 w-56 opacity-90">
        <Image
          src="/assets/ref/katsudoto/Orn-18.png"
          alt=""
          fill
          sizes="224px"
          className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
        />
      </div>
    </BotanicalSection>
  );
}
