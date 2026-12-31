import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Akash Kumar | Full-Stack Developer & Portfolio",
  description: "Freelance Software Developer specializing in MERN Stack, React, Next.js, and high-performance web applications.",
  keywords: ["Akash Kumar", "MERN Stack Developer", "Freelance Software Developer", "React Developer", "Next.js Portfolio"],
  authors: [{ name: "Akash Kumar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head />
      <body className="bg-dark-bg text-text-main min-h-screen antialiased flex flex-col transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
