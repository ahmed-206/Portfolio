import type { Metadata } from "next";
import "./globals.css";
import { Tajawal } from "next/font/google";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
});

import StarBackground from "./components/StarBackground";
// import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Ahmad Portfolio | Junior Developer",
  description: "A high end, futuristic space-themed portfolio junior developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${tajawal.variable}`}>
      <body className="antialised selection:bg-main selection:text-white font-sans">
        <StarBackground />
        {/* <CustomCursor /> */}
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
