import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/global/Navbar";

export const metadata: Metadata = {
  title: "Shopaholic",
  description: "Demo ecommerce app with Next.js and shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
