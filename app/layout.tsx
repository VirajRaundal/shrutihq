import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { IgnoreTrackingListener } from "@/components/IgnoreTrackingListener";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shrutishinde.com"),
  title: {
    default: "Shruti Shinde — PR Strategy, Earned Media & Cultural Positioning",
    template: "%s · Shruti Shinde",
  },
  description:
    "Mumbai-based PR strategist specializing in earned media, cultural positioning, executive profiling, and private account-based pitch narratives.",
  openGraph: {
    title: "Shruti Shinde — PR Strategy, Earned Media & Cultural Positioning",
    description:
      "200+ national Tier-1 features secured. Entertainment, luxury, consumer culture, and founder positioning out of Mumbai.",
    url: "https://shrutishinde.com",
    siteName: "Shruti Shinde",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shruti Shinde — PR Strategy, Earned Media & Cultural Positioning",
    description:
      "200+ national Tier-1 features secured. Entertainment, luxury, consumer culture, and founder positioning out of Mumbai.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-paper text-ink font-sans flex flex-col">
        <IgnoreTrackingListener />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
