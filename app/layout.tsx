"use client"

import { useEffect, useState } from "react"
import { Mona_Sans as FontSans } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <html lang="fr">
        <body className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )} />
      </html>
    )
  }

  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        fontSans.variable
      )}>
        <ThemeProvider
          defaultTheme="system"
          storageKey="taskmaster-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}