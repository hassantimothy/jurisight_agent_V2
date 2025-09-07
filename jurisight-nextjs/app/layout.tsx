import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"
import { ElectronMenuHandler } from "@/components/ElectronMenuHandler"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Jurisight - Legal AI Assistant",
  description: "Premium desktop application for legal professionals",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ElectronMenuHandler />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
