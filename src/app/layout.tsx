import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Dawning_of_a_New_Day } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dawning = Dawning_of_a_New_Day({
  subsets: ["latin"],
  variable: "--font-handwriting",
  weight: "400",
  display: "swap",
  adjustFontFallback: false,
});

import CustomCursor from "@/components/CustomCursor";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: {
    template: "%s | Art By Meenaja",
    default: "Art By Meenaja — Thoughts. Stories. Paintings.",
  },
  description: "A digital art journal and curated gallery built around thoughts, stories, interpretation, and paintings by artist Meenaja Morris.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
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
      className={`${inter.variable} ${cormorant.variable} ${dawning.variable} h-full antialiased`}
    >
      <body className={`${cormorant.variable} ${inter.variable} ${dawning.variable} font-sans bg-bg-primary text-text-primary antialiased selection:bg-accent-gold/30 selection:text-white flex flex-col min-h-screen`}>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
