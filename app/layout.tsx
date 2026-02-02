import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoonPhases",
  description: "Watch the moon state live",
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
