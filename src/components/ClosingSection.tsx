import Image from "next/image";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { BotanicalSection } from "@/components/ui/BotanicalSection";
import { LaceDivider } from "@/components/ui/LaceDivider";

interface ClosingSectionProps {
  guestName: string;
}

export function ClosingSection({ guestName }: ClosingSectionProps) {
  return (
    <BotanicalSection variant="pine" className="py-20 text-center">
      {/* Velvet theater curtain texture */}
      <div className="pointer-events-none absolute inset-0 opacity-24 mix-blend-soft-light">
        <Image
          src="/assets/ref/katsudoto/bg-ff.png"
          alt=""
          fill
          sizes="430px"
          className="object-cover"
        />
      </div>

      {/* Dark emerald calla lily & baby's breath flanking */}
      <Image
        src="/assets/ref/owlink/7dc82b60-d8d5-11f1-b610-6fa5a6b0bfa3.png"
        alt=""
        width={90}
        height={330}
        aria-hidden="true"
        className="animate-sway-right pointer-events-none absolute -right-4 bottom-0 z-0 w-20 opacity-55"
      />
      <Image
        src="/assets/ref/katsudoto/Orn-19.png"
        alt=""
        width={120}
        height={188}
        aria-hidden="true"
        className="animate-sway-left pointer-events-none absolute bottom-0 -left-5 z-0 w-24 opacity-50"
      />

      <div className="relative z-10 mx-auto">
        <div className="mx-auto mb-5 w-28 opacity-85">
          <Image
            src="/assets/ref/owlink/7da7f930-d8d5-11f1-b610-6fa5a6b0bfa3.png"
            alt="Ilustrasi telepon antik hijau-emas"
            width={112}
            height={80}
            className="h-auto w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
          />
        </div>

        <p className="font-cormorant text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
          Warmest Regards
        </p>
        <h2 className="section-heading mt-1 text-[#F6EEDC]">Terima Kasih</h2>
        <p className="body-copy mx-auto mt-3.5 max-w-[34ch] text-[#F6EEDC]/90">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila{" "}
          <span className="font-instrument text-lg italic text-[#DFC896]">{guestName}</span>{" "}
          berkenan hadir untuk memberikan doa restu pada hari bahagia kami.
        </p>

        <LaceDivider variant="filigree" className="my-6" />

        <p className="font-exmouth text-[3.3rem] leading-none text-[#DFC896] drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]">
          {INVITATION_DATA.couple.brideShort} &amp; {INVITATION_DATA.couple.groomShort}
        </p>
        <p className="font-cormorant mt-3 text-xs tracking-[0.22em] uppercase text-[#B9C4B0]">
          {INVITATION_DATA.dateDisplay} &bull; {INVITATION_DATA.venueShort}
        </p>
      </div>
    </BotanicalSection>
  );
}
