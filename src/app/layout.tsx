
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import Preloader from "@/components/ui/preloader";
import CustomCursor from "@/components/ui/custom-cursor";
import ServiceWorkerRegister from "@/components/ui/service-worker-register";
import BackToTop from "@/components/ui/back-to-top";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-7EV0ECX6TR";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://walidhassanriyad.swe.bd/";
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

  manifest: "/manifest.webmanifest",

  authors: [
    {
      name: "Walid Hassan Riyad",
      url: siteUrl,
    },
  ],

  creator: "Walid Hassan Riyad",

  alternates: {
    canonical: siteUrl,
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
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        <ServiceWorkerRegister />
        <Preloader />
        <CustomCursor />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
