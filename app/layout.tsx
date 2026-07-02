import type { Metadata } from "next";
import "./globals.scss";
import "../lib/fontawesome";

export const metadata: Metadata = {
  title: "Gridwork Studio — Web Design, Development & SEO Agency",
  description:
    "Gridwork Studio is a web design startup building fast, well-engineered websites. Web development, web design, SEO, and digital marketing under one roof.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
