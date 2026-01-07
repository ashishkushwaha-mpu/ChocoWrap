import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chocowrap.in"),
  title: "ChocoWrap - Custom Chocolate Wrappers & Packaging Solutions in India",
  description: "Premium custom chocolate wrappers and packaging solutions for chocolate manufacturers, home brands, and bakeries across India. Bulk orders, custom design, fast delivery. MOQ from 1000 pcs.",
  keywords: [
    "chocolate wrappers",
    "chocolate packaging",
    "custom chocolate wrappers",
    "foil chocolate wrappers",
    "chocolate bar packaging",
    "printed chocolate wrappers",
    "bulk chocolate packaging",
    "chocolate wrapper manufacturer India",
    "custom packaging for chocolates",
    "laminated chocolate wrappers",
    "eco-friendly chocolate packaging",
    "wedding chocolate wrappers",
    "birthday chocolate wrappers",
    "chocolate packaging design",
    "premium chocolate packaging",
    "wholesale chocolate packaging"
  ],
  authors: [{ name: "ChocoWrap Team" }],
  creator: "ChocoWrap",
  publisher: "ChocoWrap",
  robots: "index, follow",
  openGraph: {
    title: "ChocoWrap - Custom Chocolate Wrappers & Packaging Solutions",
    description: "India's leading manufacturer of premium chocolate packaging. Bulk supply, custom design, and fast delivery.",
    url: "https://chocowrap.in",
    siteName: "ChocoWrap",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/chocolate-wrapper-hero.png",
        width: 1440,
        height: 720,
        alt: "Premium Chocolate Wrappers and Packaging"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ChocoWrap - Custom Chocolate Wrappers & Packaging Solutions",
    description: "India's leading manufacturer of premium chocolate packaging. Bulk supply, custom design, and fast delivery.",
    images: ["/chocolate-wrapper-hero.png"],
  },
  alternates: {
    canonical: "https://chocowrap.in",
  },
  geo: "India",
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#78350f" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
