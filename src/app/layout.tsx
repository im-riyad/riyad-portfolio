
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Preloader from "@/components/ui/preloader";
import CustomCursor from "@/components/ui/custom-cursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Walid Hassan Riyad — Software Engineer",
    template: "%s — Walid Hassan Riyad",
  },
  description:
    "Personal portfolio of Walid Hassan Riyad, exploring software engineering, technology, and research.",
  metadataBase: new URL("https://walidhassanriyad.swe.bd"),
  openGraph: {
    title: "Walid Hassan Riyad — Software Engineer",
    description:
      "Explore the work, interests, and projects of Walid Hassan Riyad.",
    url: "https://walidhassanriyad.swe.bd",
    siteName: "Walid Hassan Riyad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
