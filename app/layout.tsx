import type { Metadata } from "next";
import { Inconsolata } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";

const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Anusha Hiremath | Software Engineer",
  description:
    "Software engineer working across software development, automation, AI/ML and computer vision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inconsolata.variable}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}