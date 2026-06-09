import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer"; // Import the brand-new footer

import type { Viewport } from "next";

// 1. The Core Application Metadata Profile
export const metadata: Metadata = {
  title: "Goga Synergy | Elite Trade Brokerage",
  description: "High-performance customs clearance and multi-modal haulage tracking corridors.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Goga Synergy",
  },
};

// 2. The New Next.js 14+ Specialized Viewport Export
export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        {/* The main tag wraps page contents and pushes footer to the bottom */}
        <div className="flex-grow">
          {children}
        </div>
        <Footer /> {/* Render the layout-perfect corporate footer */}
      </body>
    </html>
  );
}