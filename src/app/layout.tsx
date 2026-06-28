import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// Metadados cruciais para o PWA
export const metadata: Metadata = {
  title: "Services Tracker PWA",
  description: "Offline-first services and invoicing manager",
  manifest: "/manifest.json", // Ficheiro que dita o comportamento na tela do telemóvel
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Services Tracker",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb", // Cor da barra do sistema (Azul do Tailwind)
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Evita zoom acidental ao clicar em inputs no telemóvel
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}