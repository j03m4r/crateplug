import type { Metadata } from "next";
import { Inter, Ranchers } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ranchers = Ranchers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ranchers",
});

export const metadata: Metadata = {
  title: "Crateplug",
  description: "Easily convert Youtube videos to MP3 files with Crateplug",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ranchers.variable} antialiased flex justify-center w-full`}
      >
        <Navbar />
        <main className="w-full max-w-7xl pt-62.5">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
