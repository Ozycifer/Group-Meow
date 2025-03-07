import type React from "react"
import "@/app/globals.css"
import { Nunito } from "next/font/google"
import type { Metadata } from "next"

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
})

export const metadata: Metadata = {
  title: "Meow",
  description: "Website cho nhóm anime của chúng tôi",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${nunito.className} font-sans`}>{children}</body>
    </html>
  )
}



import './globals.css'