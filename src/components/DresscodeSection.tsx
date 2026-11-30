import Image from "next/image";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";

export function DresscodeSection() {
  return (
    <BotanicalSection id="dresscode" variant="ivory" topLace bottomLace className="py-18">
      <div className="deckled-paper relative mx-auto rounded-sm px-6 py-11 text-center text-[#17271D]">
        {/* Top Wax Seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-18 mb-3 h-20 w-20"
        >
          <Image
            src="/assets/ornaments/wax-seal-gold.webp"
            alt=""
            width={80}
            height={80}
            className="h-full w-full rounded-full object-cover shadow-[0_10px_20px_rgba(8,18,13,0.4)]"
          />
        </div>

        {/* Calla & dark blossom spray */}
        <Image
          src="/assets/ref/katsudoto/Orn-22.png"
          alt=""
          width={95}
          height={176}
          aria-hidden="true"
          className="animate-sway-right pointer-events-none absolute -top-8 -right-4 w-20 opacity-85"
        />

        <p className="font-cormorant text-[11px] font-bold tracking-[0.28em] uppercase text-[#8E6F36]">
          Attire Palette
        </p>
        <h2 className="section-heading mt-1 text-[#17271D]">Panduan Busana Tamu</h2>
        <p className="body-copy mx-auto mt-2.5 max-w-[34ch] text-[#465747]">
          Dengan penuh kehangatan, kami mengundang Anda mengenakan busana bernuansa hijau botani, gading, atau cokelat bumi.
        </p>

        {/* Reference Linen Fabric Swatch Preview */}
        <div className="mx-auto mt-6 w-36 overflow-hidden rounded-md border border-[#C8A96A]/55 p-1 shadow-sm">
          <div className="relative h-16 w-full overflow-hidden rounded-xs">
            <Image
              src="/assets/ref/owlink/f2c70d10-8f46-11f1-bede-073a9ab518d4.png"
              alt="Contoh tekstur kain linen hangat"
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>
          <p className="font-cormorant mt-1 text-[10px] tracking-[0.18em] uppercase text-[#465747]">
            Linen &bull; Silk &bull; Velvet
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-5">
          {INVITATION_DATA.dresscodeSwatches.map((swatch, idx) => (
            <div
              key={swatch.name}
              className={`flex flex-col items-center ${
                idx === INVITATION_DATA.dresscodeSwatches.length - 1 ? "col-span-2" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="h-13 w-13 rounded-full border border-[#C8A96A]/70 shadow-[inset_0_3px_8px_rgba(255,255,255,0.28),0_6px_14px_rgba(18,38,29,0.22)]"
                style={{
                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.28), transparent 55%), ${swatch.hex}`,
                }}
              />
              <span className="font-instrument mt-2.5 text-[1.1rem] text-[#17271D]">
                {swatch.name}
              </span>
              <span className="meta-copy text-[#465747]">{swatch.note}</span>
            </div>
          ))}
        </div>
      </div>
    </BotanicalSection>
  );
}
