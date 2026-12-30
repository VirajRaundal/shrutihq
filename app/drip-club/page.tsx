import type { Metadata } from "next";
import { DripClubPitch } from "@/components/pitch/DripClubPitch";
import { DRIP_CLUB_PITCH } from "@/data/pitches/drip-club";

export const metadata: Metadata = {
  title: DRIP_CLUB_PITCH.ogMetadata.title,
  description: DRIP_CLUB_PITCH.ogMetadata.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  openGraph: {
    title: DRIP_CLUB_PITCH.ogMetadata.title,
    description: DRIP_CLUB_PITCH.ogMetadata.description,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: DRIP_CLUB_PITCH.ogMetadata.title,
    description: DRIP_CLUB_PITCH.ogMetadata.description,
  },
};

export default function DripClubPage() {
  return <DripClubPitch config={DRIP_CLUB_PITCH} />;
}
