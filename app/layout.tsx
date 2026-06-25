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
    "Motion capture, interactive experiences, application development, and immersive technology solutions.",
  keywords: [
    "Valdus Interactive",
    "Motion Capture Thailand",
    "Interactive Installation",
    "Interactive Experiences",
    "Application Development",
    "Immersive Technology",
    "Digital Experience",
    "Virtual Production",
    "Game Development",
    "Bangkok Technology Studio",
  ],
  authors: [{ name: "Valdus Interactive" }],
  openGraph: {
    title: "Valdus Interactive",
    description:
      "Motion capture, interactive experiences, application development, and immersive technology solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Valdus Interactive",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Valdus Interactive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Valdus Interactive",
    description:
      "Motion capture, interactive experiences, application development, and immersive technology solutions.",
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