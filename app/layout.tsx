import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "cyrillic"], // Added cyrillic for Russian content
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"], // Extended weight range for more typography options
})

export const metadata: Metadata = {
  title: "Fitness Technology - Сертификация фитнес-тренеров",
  description:
    "Профессиональные курсы и сертификация для фитнес-тренеров в России. Получите официальный сертификат и станьте квалифицированным специалистом.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} antialiased`}>
      <head>
        <style>{`
html {
  font-family: ${inter.style.fontFamily};
  --font-sans: ${inter.variable};
  --font-heading: ${inter.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
