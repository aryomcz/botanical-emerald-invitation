import type { Metadata } from "next";
import { INVITATION_DATA } from "@/lib/invitation-data";
import { GuestGeneratorClient } from "@/components/GuestGeneratorClient";

export const metadata: Metadata = {
  title: `Studio Tamu Undangan | ${INVITATION_DATA.couple.shortNames}`,
  description: "Generator tautan personal dan pesan WhatsApp untuk daftar tamu undangan.",
  robots: { index: false, follow: false },
};

export default function GeneratePage() {
  return <GuestGeneratorClient />;
}
