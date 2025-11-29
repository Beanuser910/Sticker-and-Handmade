import type React from "react"
import type { Metadata } from "next"
import { Varela_Round, Nunito } from "next/font/google"

import "./globals.css"

const varelaRound = Varela_Round({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-varela",
})

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
})

export const metadata: Metadata = {
  title: "Bear & Bloom | Handmade Stickers & Plushies",
  description:
    "Discover adorable handmade stickers and plushies at Bear & Bloom. Softest hugs & prettiest peels from our pink tulip garden picnic.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${varelaRound.variable} ${nunito.variable} font-sans antialiased bg-rose-50 text-stone-600`}>
        {children}

      </body>
    </html>
  )
}
