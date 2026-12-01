import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/baloo-thambi-2/600.css";
import "@fontsource/baloo-thambi-2/800.css";
import "@fontsource/mukta-malar/400.css";
import "@fontsource/mukta-malar/600.css";
import "./bootstrap-grid.css";
import "./globals.css";
import { site } from "@/lib/content";
import logo from "../assets/stylish_english_hub.jpeg";

const description =
  "Academic tuition, spoken English, reading, public speaking and confidence-building in Melapalayam, Tirunelveli.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Stylish English Academy | Learn. Speak. Achieve.",
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: logo.src,
    apple: logo.src,
  },
  openGraph: {
    title: site.name,
    description,
    url: site.url,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: logo.src,
        width: logo.width,
        height: logo.height,
        alt: `${site.name} Logo`,
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#e5e5e5" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
