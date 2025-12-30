import "./globals.css";
import clsx from "clsx";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PSER KML Explorer",
  description: "AI-assisted map inspector for PSER project KML files."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx(inter.className, "bg-slate-50 text-slate-900 min-h-screen")}>
        {children}
      </body>
    </html>
  );
}
