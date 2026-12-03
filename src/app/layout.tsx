import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} — Modern Dentistry & Smile Care`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Exceptional care. Confident smiles. A modern dental clinic concept designed around patient comfort, clear communication, and thoughtful smile care.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Modern Dentistry & Smile Care`,
    description:
      "Exceptional care. Confident smiles. Designed & Developed by FortPixel.",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Avenor Dental modern clinic reception and lounge",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-white text-[#17252B] antialiased selection:bg-[#167C8C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
