import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Body font — quiet workhorse
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

// Heading font — placeholder using a Google Font substitute for now.
// We'll swap this for a self-hosted General Sans / Cabinet Grotesk file
// from Fontshare once you download it, since those aren't on Google Fonts.
import { Plus_Jakarta_Sans } from "next/font/google";

const heading = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SellWise",
  description: "Open your store. Sell on your terms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${heading.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
