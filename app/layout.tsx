import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/shared/ui/Header";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* FULL WIDTH */}
        <Header />

        {/* LIMITED WIDTH CONTENT */}
        <main className="max-w-[1200px] mx-auto px-4">
          {children}
        </main>
      </body>
    </html>
  );
}
