"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, MessageCircle, Send } from "lucide-react";
import { INVITATION_DATA, sanitizeGuestName } from "@/lib/invitation-data";

const INITIAL_GUESTS = [
  "Keluarga Besar Adi Nugroho",
  "dr. Rina Permata",
  "Bapak Rizky Pratama",
].join("\n");

const subscribeNoop = () => () => {};

export function GuestGeneratorClient() {
  const [rawGuests, setRawGuests] = useState(INITIAL_GUESTS);
  const [template, setTemplate] = useState(INVITATION_DATA.defaultWaTemplate);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const origin = useSyncExternalStore(
    subscribeNoop,
    () => window.location.origin,
    () => "https://nadia-arga.vercel.app"
  );

  const guestList = useMemo(() => {
    const seen = new Set<string>();
    const items: { name: string; link: string; message: string }[] = [];
    for (const line of rawGuests.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const safeName = sanitizeGuestName(trimmed);
      if (seen.has(safeName)) continue;
      seen.add(safeName);
      const link = `${origin}/?to=${encodeURIComponent(safeName)}`;
      const message = template
        .replaceAll("{nama}", safeName)
        .replaceAll("{link}", link);
      items.push({ name: safeName, link, message });
    }
    return items;
  }, [rawGuests, template, origin]);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard blocked on non-HTTPS origins other than localhost
    }
  };

  return (
    <div className="surface-velvet min-h-dvh px-5 py-8 text-[#F5F2EB] md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col justify-between gap-4 border-b border-[#C8A96A]/25 pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-[2rem] font-semibold leading-tight text-[#F5F2EB]">
              Studio Tautan Undangan Tamu
            </h1>
            <p className="meta-copy mt-1 text-[#9DB3A1]">
              Buat tautan personal dan pesan WhatsApp untuk setiap tamu undangan {INVITATION_DATA.couple.shortNames}.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-[#C8A96A]/55 px-5 py-2.5 text-[0.875rem] font-medium text-[#DFC896] transition-[background-color,border-color] duration-200 hover:bg-[#C8A96A]/15 hover:border-[#DFC896]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Undangan</span>
          </Link>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
          {/* Left Panel: Bulk Input + WhatsApp Template */}
          <div className="space-y-6 rounded-sm border border-[#C8A96A]/30 bg-[#0B1913]/85 p-6">
            <div>
              <label htmlFor="guest-input" className="block font-serif text-[1.25rem] font-semibold text-[#F5F2EB]">
                Daftar Nama Tamu
              </label>
              <p className="meta-copy mt-1 text-[#9DB3A1]">Satu nama tamu per baris.</p>
              <textarea
                id="guest-input"
                rows={6}
                value={rawGuests}
                onChange={(e) => setRawGuests(e.target.value)}
                placeholder="Contoh: Keluarga Besar Adi Nugroho"
                className="mt-3 w-full rounded-sm border border-[#C8A96A]/35 bg-[#12261D] p-3 text-[0.9375rem] text-[#F5F2EB] placeholder:text-[#9DB3A1]/60 focus:border-[#DFC896] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wa-template" className="block font-serif text-[1.25rem] font-semibold text-[#F5F2EB]">
                Template Pesan WhatsApp
              </label>
              <p className="meta-copy mt-1 text-[#9DB3A1]">
                Gunakan placeholder <code className="text-[#DFC896]">{"{nama}"}</code> dan{" "}
                <code className="text-[#DFC896]">{"{link}"}</code>.
              </p>
              <textarea
                id="wa-template"
                rows={8}
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="mt-3 w-full rounded-sm border border-[#C8A96A]/35 bg-[#12261D] p-3 text-[0.875rem] leading-relaxed text-[#F5F2EB] focus:border-[#DFC896] focus:outline-none"
              />
            </div>
          </div>

          {/* Right Panel: Generated Links List */}
          <div className="rounded-sm border border-[#C8A96A]/30 bg-[#0B1913]/85 p-6">
            <div className="flex items-center justify-between border-b border-[#C8A96A]/20 pb-4">
              <h2 className="font-serif text-[1.375rem] font-semibold text-[#F5F2EB]">
                Daftar Tautan Siap Kirim ({guestList.length})
              </h2>
            </div>

            {guestList.length === 0 ? (
              <p className="body-copy py-10 text-center text-[#9DB3A1]">
                Masukkan minimal satu nama tamu di panel sebelah kiri.
              </p>
            ) : (
              <ul className="divide-y divide-[#C8A96A]/20">
                {guestList.map((guest, idx) => {
                  const linkKey = `link-${idx}`;
                  const msgKey = `msg-${idx}`;
                  const waHref = `https://wa.me/?text=${encodeURIComponent(guest.message)}`;
                  return (
                    <li key={guest.name} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-serif text-[1.25rem] font-semibold text-[#F5F2EB]">
                          {guest.name}
                        </p>
                        <p className="meta-copy mt-0.5 truncate text-[#9DB3A1]">{guest.link}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => copyText(linkKey, guest.link)}
                          className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A96A]/45 bg-[#1E3A2F] px-4 py-2 text-[0.875rem] text-[#F5F2EB] transition-[background-color,border-color] duration-200 hover:border-[#DFC896]"
                        >
                          {copiedKey === linkKey ? (
                            <Check className="h-4 w-4 text-[#DFC896]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4 text-[#DFC896]" aria-hidden="true" />
                          )}
                          <span>{copiedKey === linkKey ? "Tersalin" : "Salin Tautan"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => copyText(msgKey, guest.message)}
                          className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A96A]/45 bg-[#12261D] px-4 py-2 text-[0.875rem] text-[#F5F2EB] transition-[background-color,border-color] duration-200 hover:border-[#DFC896]"
                        >
                          {copiedKey === msgKey ? (
                            <Check className="h-4 w-4 text-[#DFC896]" aria-hidden="true" />
                          ) : (
                            <MessageCircle className="h-4 w-4 text-[#DFC896]" aria-hidden="true" />
                          )}
                          <span>{copiedKey === msgKey ? "Tersalin" : "Salin Pesan"}</span>
                        </button>

                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#C8A96A] px-4 py-2 text-[0.875rem] font-medium text-[#12261D] transition-[background-color] duration-200 hover:bg-[#DFC896]"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Kirim WhatsApp</span>
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
