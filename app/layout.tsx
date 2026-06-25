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
  metadataBase: new URL("https://valdus.co.th"),

  title: "Valdus Interactive",

  description:
    "Motion Capture, Interactive Games, Applications, and Immersive Experiences.",

  keywords: [
    "Valdus Interactive",
    "Valdus Interactive Studio",
    "BE LOST",
    "Survival Horror",
    "Horror Game",
    "Indie Game Studio",
    "Thai Game Developer",
    "Steam Game",
  ],

  authors: [{ name: "Valdus Interactive Studio" }],

  openGraph: {
    title: "Valdus Interactive Studio",
    description:
      "Motion Capture, Interactive Games, Applications, and Immersive Experiences.",
    type: "website",
    locale: "en_US",
    siteName: "Valdus Interactive Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Valdus Interactive Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Valdus Interactive Studio",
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