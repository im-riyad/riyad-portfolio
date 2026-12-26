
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

const siteUrl = "https://im-riyad.github.io/riyad-portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Walid Hassan Riyad — Software Engineer",
    template: "%s — Walid Hassan Riyad",
  },

  description:
    "Personal portfolio of Walid Hassan Riyad, a Software Engineering student interested in software development, artificial intelligence, data science, and emerging technologies.",

  applicationName: "Walid Hassan Riyad",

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
  },

  twitter: {
    card: "summary_large_image",
    title: "Walid Hassan Riyad — Software Engineer",
    description:
      "Explore the work, projects, technical skills, and interests of Walid Hassan Riyad.",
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
