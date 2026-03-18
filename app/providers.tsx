"use client"

import type React from "react"

import { AuthProvider } from "@/lib/auth-context"
import { SOSProvider } from "@/lib/sos-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SOSProvider>{children}</SOSProvider>
    </AuthProvider>
  )
}
