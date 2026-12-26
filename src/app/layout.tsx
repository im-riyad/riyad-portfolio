
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Preloader from "@/components/ui/preloader";
import CustomCursor from "@/components/ui/custom-cursor";
import ServiceWorkerRegister from "@/components/ui/service-worker-register";
import BackToTop from "@/components/ui/back-to-top";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://im-riyad.github.io/riyad-portfolio/";
const socialImageUrl = `${siteUrl}og-image.png`;

export const viewport: Viewport = {
  themeColor: "#f5f3ee",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Walid Hassan Riyad — Software Engineer",
    template: "%s — Walid Hassan Riyad",
  },

  description:
    "Portfolio of Walid Hassan Riyad, a Software Engineering student exploring software development, AI, data science, and emerging technologies.",

  applicationName: "Walid Hassan Riyad",

  manifest: "/riyad-portfolio/manifest.webmanifest",

  authors: [
    {
      name: "Walid Hassan Riyad",
      url: "https://walidhassanriyad.swe.bd",
    },
  ],

  creator: "Walid Hassan Riyad",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Walid Hassan Riyad — Software Engineer",
    description:
      "Explore the work, projects, technical skills, and interests of Walid Hassan Riyad.",
    url: siteUrl,
    siteName: "Walid Hassan Riyad",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: "Walid Hassan Riyad — Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Walid Hassan Riyad — Software Engineer",
    description:
      "Explore the work, projects, technical skills, and interests of Walid Hassan Riyad.",
    images: [socialImageUrl],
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
        <ServiceWorkerRegister />
        <Preloader />
        <CustomCursor />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
