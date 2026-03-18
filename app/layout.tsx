import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import Navigation from "@/components/navigation"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RESCUE GUIDE",
  description:
    "Fast emergency response at your fingertips. One tap to alert responders with your location and medical information.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/rescue-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/rescue-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/rescue-logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Providers>
          <Navigation />
          {children}
        </Providers>
        {/* Analytics component removed */}
      </body>
    </html>
  )
}
