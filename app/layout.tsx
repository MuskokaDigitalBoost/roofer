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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Northline Roofing — Website Concept",
  description:
    "A premium fictional roofing website concept created for client sales presentations.",
  openGraph: {
    title: "Northline Roofing — Website Concept",
    description: "A stronger roof. A calmer homeowner.",
    images: [
      {
        url: "/og.png",
        width: 1792,
        height: 928,
        alt: "Northline Roofing concept website social preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Northline Roofing — Website Concept",
    description: "A stronger roof. A calmer homeowner.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
