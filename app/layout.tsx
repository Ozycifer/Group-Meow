import type React from "react";
import "@/app/globals.css";
import { Nunito } from "next/font/google";
import type { Metadata } from "next";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Group Meow",
  description: "Website của Meow",
  generator: "v0.dev",
  icons: {
    icon: "/KA.webp", // Đường dẫn đến favicon
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${nunito.className} font-sans`}>{children}</body>
    </html>
  );
}
