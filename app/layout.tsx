import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/baloo-thambi-2/600.css";
import "@fontsource/baloo-thambi-2/800.css";
import "@fontsource/mukta-malar/400.css";
import "@fontsource/mukta-malar/600.css";
import "./bootstrap-grid.css";
import "./globals.css";
import { site } from "@/lib/content";

const description = "Academic tuition, spoken English, reading, public speaking and confidence-building in Melapalayam, Tirunelveli.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Stylish English Academy | Learn. Speak. Achieve.",
  description,
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description, url: site.url, locale: "en_IN", type: "website" },
};

export const viewport: Viewport = { themeColor: "#e5e5e5" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
