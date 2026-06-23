import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://fourteenrain.com"),

  title: "Fourteen Rain Studio",

  description:
    "Independent game studio creating atmospheric horror experiences inspired by memory, culture, and cinematic storytelling.",

  keywords: [
    "Fourteen Rain",
    "Fourteen Rain Studio",
    "BE LOST",
    "Survival Horror",
    "Horror Game",
    "Indie Game Studio",
    "Thai Game Developer",
    "Steam Game",
  ],

  authors: [{ name: "Fourteen Rain Studio" }],

  openGraph: {
    title: "Fourteen Rain Studio",
    description:
      "Independent game studio creating atmospheric horror experiences inspired by memory, culture, and cinematic storytelling.",
    type: "website",
    locale: "en_US",
    siteName: "Fourteen Rain Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fourteen Rain Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fourteen Rain Studio",
    description:
      "Independent game studio creating atmospheric horror experiences inspired by memory, culture, and cinematic storytelling.",
    images: ["/og-image.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}