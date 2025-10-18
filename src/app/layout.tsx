import type { Metadata } from "next";
import { GeistSans, GeistMono } from "next/font/google";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = GeistSans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = GeistMono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "savewise",
  description: "savewise is your trusted digital platform for automated savings, low-risk investments, and instant loans, designed specifically for young Nigerians to foster financial discipline and independence from unreliable traditional banking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen overflow-x-hidden`}
      >
        <div className="w-[98%] md:w-[90%] 2xl:w-[80%] mx-auto pt-[2rem]">
          <Navbar />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
