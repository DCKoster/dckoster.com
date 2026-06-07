import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dani\u00ebl Koster | Project Hub",
    template: "%s | Dani\u00ebl Koster",
  },
  description:
    "A curated collection of digital projects, experiments, and links by Dani\u00ebl Koster.",
  metadataBase: new URL("https://dckoster.com"),
  openGraph: {
    title: "Dani\u00ebl Koster | Project Hub",
    description:
      "Explore apps, web projects, and creative experiments in a calm, modern personal hub.",
    type: "website",
    url: "/",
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
      className={`${manrope.variable} ${sora.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
