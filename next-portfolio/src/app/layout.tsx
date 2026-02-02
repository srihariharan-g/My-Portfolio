import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Configuring Metadata
export const metadata: Metadata = {
  title: "Srihariharan G - ECE Engineer",
  description: "ECE Undergraduate | Embedded Systems & IoT Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
