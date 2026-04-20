import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecoveryCircle — Heal Together, Grow Together",
  description:
    "Join RecoveryCircle — America's premier virtual recovery community. Attend meetings, earn KarmaCoins, get certified, and shop our wellness store.",
  keywords: [
    "recovery",
    "support meetings",
    "mental health",
    "virtual meetings",
    "recovery community",
    "karmacoins",
  ],
  openGraph: {
    title: "RecoveryCircle",
    description: "Heal Together, Grow Together",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080d1a] text-white antialiased">{children}</body>
    </html>
  );
}
