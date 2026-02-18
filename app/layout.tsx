import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoonPhases — Real-time Lunar Phase",
  description:
    "Real-time 3D moon phase visualization with astronomical data. See the current illumination, position, and upcoming lunar phases based on your location.",
  openGraph: {
    title: "MoonPhases",
    description: "Real-time 3D moon phase visualization based on your location.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MoonPhases",
    description: "Real-time 3D moon phase visualization based on your location.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[hsl(235,73%,4%)] flex align-middle justify-center text-white">
        {children}
      </body>
    </html>
  );
}
