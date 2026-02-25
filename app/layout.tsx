import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

// Heading Font: Bold and Industrial
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Body Font: Clean and Modern
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Fit Factory | Elite Fitness & Strength",
  description: "High-performance gym training, Boxing, Zumba, and Muay Thai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // We add "dark" here so the site defaults to the dark theme
    <html lang="en" className={`${oswald.variable} ${inter.variable} dark`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}