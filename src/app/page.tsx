import { Suspense } from "react";
import type { Metadata } from "next";
import { INVITATION_DATA, sanitizeGuestName } from "@/lib/invitation-data";
import { InvitationClient } from "@/components/InvitationClient";

type HomeSearchParams = Promise<{ to?: string | string[] }>;

function extractGuestParam(to?: string | string[]): string {
  const raw = Array.isArray(to) ? to[0] : to;
  return sanitizeGuestName(raw);
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: HomeSearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const guestName = extractGuestParam(params.to);

  return {
    title: `Undangan Pernikahan ${INVITATION_DATA.couple.shortNames} untuk ${guestName}`,
    description: `Kepada Yth. ${guestName}, kami mengundang Anda untuk merayakan hari bahagia pernikahan ${INVITATION_DATA.couple.shortNames}.`,
    openGraph: {
      title: `Undangan Pernikahan ${INVITATION_DATA.couple.shortNames}`,
      description: `Khusus untuk ${guestName}. ${INVITATION_DATA.dateDisplay} di ${INVITATION_DATA.venueShort}.`,
      images: ["/photos/og-cover.jpg"],
    },
  };
}

async function GuestInvitation({ searchParams }: { searchParams: HomeSearchParams }) {
  const params = await searchParams;
  const guestName = extractGuestParam(params.to);
  return <InvitationClient guestName={guestName} />;
}

export default function HomePage({ searchParams }: { searchParams: HomeSearchParams }) {
  return (
    <Suspense fallback={<InvitationClient guestName="Bapak/Ibu/Saudara/i" />}>
      <GuestInvitation searchParams={searchParams} />
    </Suspense>
  );
}
