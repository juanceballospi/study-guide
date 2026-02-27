import type { Metadata } from "next";
import { Outfit, SUSE_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const suse_mono = SUSE_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Guía de estudio",
  description: "Tecnología en Desarrollo de Software y Aplicativos Móviles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${suse_mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
