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
  title: "Usman Yousuf — Flutter & Android Engineer",
  description: "Portfolio of Usman Yousuf, a Flutter and Android engineer building precise, scalable mobile product experiences.",
  openGraph: {
    title: "Usman Yousuf — Flutter & Android Engineer",
    description: "Mobile experiences that move with purpose.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Usman Yousuf — Flutter & Android Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Usman Yousuf — Flutter & Android Engineer",
    description: "Mobile experiences that move with purpose.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
