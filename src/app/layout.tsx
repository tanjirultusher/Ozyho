import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ApiProvider } from "@/context/ApiContext";
import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ozyho | Next-Gen Software Solutions",
  description:
    "Ozyho delivers scalable, secure, and innovative tech solutions designed for the modern architectural era of enterprise technology.",
  keywords: ["software", "web development", "AI", "cloud", "enterprise"],
  openGraph: {
    title: "Ozyho | Next-Gen Software Solutions",
    description: "Architecting secure, scalable, and innovative software solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body>
        <AppProvider>
          <ApiProvider>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </ApiProvider>
        </AppProvider>
      </body>
    </html>
  );
}
