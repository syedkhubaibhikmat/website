import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechCraft Solutions - Custom Software Development",
  description: "We build premium digital products, web applications, mobile apps, and enterprise systems for startups and businesses. Expert team delivering scalable solutions.",
  keywords: "software development, web apps, mobile apps, custom software, enterprise systems, AI solutions",
  authors: [{ name: "TechCraft Solutions" }],
  openGraph: {
    title: "TechCraft Solutions - Custom Software Development",
    description: "Premium software development services for modern businesses",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechCraft Solutions",
    description: "Premium software development services",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
