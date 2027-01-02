import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/restaurant";
import "./globals.css";

// Latin characters only. The Google version adds hundreds of Japanese font files.
const zenKaku = localFont({
  src: [
    { path: "../fonts/zen-kaku-gothic-new-500.woff2", weight: "500" },
    { path: "../fonts/zen-kaku-gothic-new-700.woff2", weight: "700" },
  ],
  variable: "--font-zen-kaku",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={zenKaku.variable}
    >
      <body className="bg-white" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
