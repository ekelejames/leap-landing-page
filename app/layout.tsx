import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LEAP Initiative Landing Page",
  description: "First ever docker-powered practice platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
      <div className="absolute inset-0 z-[-1] min-h-screen">
          <LightRays
              raysOrigin="top-center-offset"
              raysColor="#006400"
              raysSpeed={2.5}
              lightSpread={0.8}
              rayLength={2.2}
              followMouse={true}
              mouseInfluence={0.5}
              noiseAmount={0.1}
              distortion={0.05}
          />
      </div>

      <main>
          {children}
      </main>
      </body>
    </html>
  );
}
