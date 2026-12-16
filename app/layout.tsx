import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import Loader from "@/components/ui/Loader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Classic Cosmetics",
    template: "%s | Classic Cosmetics",
  },
  description: "Elegance in Every Detail",
  metadataBase: new URL(
    process.env.SITE_URL ?? "https://classic-cosmetics.vercel.app",
  ),
  icons: {
    icon: "/icon-32.png",
    apple: "/icon-180.png",
  },
  openGraph: {
    siteName: "Classic Cosmetics",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#1F7A4D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
      </head>
      <body className="min-h-screen w-full overflow-x-hidden overflow-y-auto font-sans">
        <Loader />
        {children}
      </body>
    </html>
  );
}
