import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Funngro – Teen Freelancing & Internship Platform",
  description: "Funngro connects talented teens with companies for real-world freelance projects, internships, and skill development opportunities.",
  openGraph: {
    title: "Funngro – Teen Freelancing & Internship Platform",
    description: "Funngro connects talented teens with companies for real-world freelance projects, internships, and skill development opportunities.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans selection:bg-primary selection:text-dark">
        <Navbar />
        <main className="flex-grow pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
