import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "../globals.css";
import { SITE_URL, SOCIAL_LINKS } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MobileDock } from "@/components/layout/MobileDock";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { LaunchScreen, LAUNCH_BOOTSTRAP } from "@/components/motion/LaunchScreen";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const body = Instrument_Sans({
  variable: "--font-site-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Bricolage_Grotesque({
  variable: "--font-site-display",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-site-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WEBORA — We Build Websites That Grow Brands",
    template: "%s — WEBORA",
  },
  description:
    "WEBORA builds professional websites, e-commerce stores and digital experiences that help businesses grow online.",
  keywords: [
    "web development",
    "website design",
    "business website",
    "e-commerce website",
    "website development company",
    "website redesign",
    "responsive website",
    "UI UX design",
    "local business website",
  ],
  authors: [{ name: "WEBORA" }],
  creator: "WEBORA",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "WEBORA",
    title: "WEBORA — We Build Websites That Grow Brands",
    description:
      "WEBORA builds professional websites, e-commerce stores and digital experiences that help businesses grow online.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WEBORA — We Build Websites That Grow Brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WEBORA — We Build Websites That Grow Brands",
    description:
      "WEBORA builds professional websites, e-commerce stores and digital experiences that help businesses grow online.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05070D",
  colorScheme: "dark",
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "WEBORA",
  description:
    "WEBORA builds professional websites, e-commerce stores and digital experiences that help businesses grow online.",
  slogan: "We Build Websites That Grow Brands",
  url: SITE_URL,
  email: "webora99@gmail.com",
  sameAs: [SOCIAL_LINKS.instagram.href, SOCIAL_LINKS.linkedin.href, SOCIAL_LINKS.facebook.href],
  areaServed: "IN",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${serif.variable} scroll-smooth`}
    >
      <body className="site bg-navy-deep text-white antialiased selection:bg-blue selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        {/* Runs before paint so returning visitors never see a flash of the launch screen. */}
        <script dangerouslySetInnerHTML={{ __html: LAUNCH_BOOTSTRAP }} />
        <SmoothScroll />
        <LaunchScreen />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <WhatsAppFab />
        <MobileDock />
        <Footer />
      </body>
    </html>
  );
}
