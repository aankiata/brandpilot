import type { Metadata } from "next";
import "./globals.css";
import "./cinematic.css";

export const metadata: Metadata = {
  title: "BRANDPILOT — Precision. Presence in Motion.",
  description:
    "An independent brand intelligence and campaign engineering concept, demonstrated through The Quiet Arrival.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
