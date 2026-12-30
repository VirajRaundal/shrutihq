import type { Metadata } from "next";
import { GullyLabsPitch } from "@/components/pitch/GullyLabsPitch";
import { GULLY_LABS_PITCH } from "@/data/pitches/gully-labs";

export const metadata: Metadata = {
  title: GULLY_LABS_PITCH.ogMetadata.title,
  description: GULLY_LABS_PITCH.ogMetadata.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  openGraph: {
    title: GULLY_LABS_PITCH.ogMetadata.title,
    description: GULLY_LABS_PITCH.ogMetadata.description,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: GULLY_LABS_PITCH.ogMetadata.title,
    description: GULLY_LABS_PITCH.ogMetadata.description,
  },
};

export default function GullyLabsPage() {
  return <GullyLabsPitch config={GULLY_LABS_PITCH} />;
}
