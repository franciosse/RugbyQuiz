import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rugby Quiz",
  description: "Testez vos connaissances sur le rugby : règles, histoire et postes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-linear-to-br from-green-950 via-green-900 to-emerald-950">
        {children}
      </body>
    </html>
  );
}
