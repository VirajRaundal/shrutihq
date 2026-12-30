import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { PressRoom } from "@/components/portfolio/PressRoom";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { CulturalNotes } from "@/components/portfolio/CulturalNotes";
import { Footer } from "@/components/portfolio/Footer";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export default function HomePage() {
  const customPortraitPath = path.join(
    process.cwd(),
    "public",
    "images",
    "shruti-portrait.jpg"
  );
  const portraitSrc = fs.existsSync(customPortraitPath)
    ? "/images/shruti-portrait.jpg"
    : PORTFOLIO_PROFILE.portraitSrc;

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero portraitSrc={portraitSrc} />
        <PressRoom />
        <CaseStudies />
        <CulturalNotes />
      </main>
      <Footer />
    </div>
  );
}
