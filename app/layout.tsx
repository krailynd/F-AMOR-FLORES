import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { MainNavigation } from "@/components/main-navigation"

export const metadata: Metadata = {
  title: "Flores de Amor - Para Francesca ❤️",
  description: "Un tour romántico de flores amarillas y rosas, con amor de Elvis para Francesca",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense>
          <MainNavigation />
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
