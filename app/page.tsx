import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Smart Emergency Response System</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Fast, reliable emergency response at your fingertips. One tap to alert responders with your location and
              medical information.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/sos"
                className="inline-block bg-primary text-white px-8 py-4 rounded font-semibold text-lg hover:bg-primary-light transition-colors"
              >
                Access SOS Alert
              </Link>
              <Link
                href="/register"
                className="inline-block border-2 border-primary text-primary px-8 py-4 rounded font-semibold text-lg hover:bg-red-50 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-foreground">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">One-Tap Alert</h3>
            <p className="text-gray-600">
              Press the SOS button and immediately alert emergency responders with your precise location.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Auto-Location</h3>
            <p className="text-gray-600">
              Your exact GPS coordinates are automatically sent to emergency services for faster response.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Medical Profile</h3>
            <p className="text-gray-600">
              Share your medical history, allergies, and medications instantly with responders.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Why Choose us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded bg-primary text-white">
                  <span className="text-xl">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Emergency Response</h3>
                <p className="text-gray-600">
                  Round-the-clock monitoring ensures rapid response to your emergency alerts.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded bg-primary text-white">
                  <span className="text-xl">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Find Nearby Hospitals</h3>
                <p className="text-gray-600">
                  Instantly locate the nearest hospitals and medical facilities on a live map.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded bg-primary text-white">
                  <span className="text-xl">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Emergency Contacts</h3>
                <p className="text-gray-600">
                  Your emergency contacts are automatically notified when you send an alert.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded bg-primary text-white">
                  <span className="text-xl">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Privacy Focused</h3>
                <p className="text-gray-600">
                  Your data is encrypted and only shared with verified emergency responders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Be Prepared, Stay Safe</h2>
          <p className="text-xl text-gray-600 mb-8">
            Create your account today and set up your medical profile. When an emergency happens, help is just one tap
            away.
          </p>
          <Link
            href="/register"
            className="inline-block bg-primary text-white px-8 py-4 rounded font-semibold text-lg hover:bg-primary-light transition-colors"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">RESCUE GUIDE</h4>
              <p className="text-gray-300">Emergency alert system for faster emergency response.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/sos" className="hover:text-white">
                    SOS Alert
                  </Link>
                </li>
                <li>
                  <Link href="/hospitals" className="hover:text-white">
                    Hospitals
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Account</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/profile" className="hover:text-white">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-white">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Emergency</h4>
              <p className="text-gray-300">For life-threatening emergencies, always call 112</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
            <p>&copy; 2025 RESCUE GUIDE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
