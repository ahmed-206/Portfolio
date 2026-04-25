import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
import StarBackground from "./components/StarBackground";
import CustomCursor from "./components/CustomCursor";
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
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable}`}
    >
      <body className="antialised selection:bg-neon-blue selection:text-white font-sans">
        <StarBackground />
        <CustomCursor />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        </body>
    </html>
  );
}
