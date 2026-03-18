"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function Navigation() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (path: string) => pathname === path

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            RESCUE GUIDE
          </Link>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link
                  href="/"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/sos"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/sos") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  SOS
                </Link>
                <Link
                  href="/hospitals"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/hospitals") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  Hospitals
                </Link>
                <Link
                  href="/profile"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/profile") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  Profile
                </Link>
                <Link
                  href="/dashboard"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/dashboard") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-foreground">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 rounded bg-primary text-white text-sm font-medium hover:bg-primary-light transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`text-sm font-medium transition-colors ${
                    isActive("/login") ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary text-white text-sm font-medium rounded hover:bg-primary-light transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
