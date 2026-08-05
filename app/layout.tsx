import type { Metadata } from "next";
import { Ovo, Noto_Sans_Armenian } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { config } from "@/lib/config";

const notoSansArmenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  variable: "--font-armenian",
  weight: ["400", "500", "600", "700"],
});

const legan = localFont({
  src: "./fonts/Legan.woff",
  variable: "--font-legan",
  weight: "100 900",
});

const thesignature = localFont({
  src: "./fonts/Thesignature.ttf",
  variable: "--font-thesignature",
  weight: "100 900",
});

const wonder = localFont({
  src: "./fonts/Wonder.woff",
  variable: "--font-wonder",
  weight: "100 900",
});

const ovo = Ovo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ovo",
});

export const metadata: Metadata = {
  title: `The Wedding of ${config.coupleNames}`,
  description: `Wedding Invitation of ${config.coupleNames}, made by Peter Shaan`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hy">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body
        className={`bg-[#0a0a0a] ${ovo.variable} ${notoSansArmenian.variable} ${thesignature.variable} ${wonder.variable} ${legan.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
