import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Smart Personal Finance Dashboard",
  description: "Track expenses, budgets, and spending trends."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-dvh">
          <Navbar />
          <div className="mx-auto max-w-6xl px-4 pb-12">{children}</div>
        </div>
      </body>
    </html>
  );
}

