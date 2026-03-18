"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useSOS } from "@/lib/sos-context"
import ProtectedRoute from "@/components/protected-route"

export default function SOSPage() {
  const { user } = useAuth()
  const { addAlert, lastAlert } = useSOS()
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState("")
  const [confirmSOS, setConfirmSOS] = useState(false)
  const [sosTriggered, setSOSTriggered] = useState(false)
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setLocationError("")
        },
        (error) => {
          setLocationError("Unable to get your location. Please enable location services.")
          console.error("Geolocation error:", error)
        },
      )
    } else {
      setLocationError("Geolocation is not supported by your browser.")
    }
  }, [])

  const handleSOSClick = () => {
    setConfirmSOS(true)
  }

  const handleConfirmSOS = () => {
    if (!location) {
      setLocationError("Location not available. Please try again.")
      return
    }

    const sosAlert = {
      id: "sos-" + Date.now(),
      userId: user?.id || "1",
      latitude: location.lat,
      longitude: location.lng,
      status: "active" as const,
      createdAt: new Date().toISOString(),
      medicalProfile: {
        bloodGroup: "O+",
        allergies: "Penicillin",
        conditions: "Hypertension",
        medications: "Lisinopril",
      },
      emergencyContacts: [
        { name: "John Doe", phone: "+1-555-0100" },
        { name: "Jane Smith", phone: "+1-555-0101" },
      ],
    }

    addAlert(sosAlert)
    setSOSTriggered(true)
    setConfirmSOS(false)

    let count = 5
    const timer = setInterval(() => {
      count--
      setCountdown(count)
      if (count === 0) {
        clearInterval(timer)
      }
    }, 1000)
  }

  const handleCancel = () => {
    setConfirmSOS(false)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* SOS Button Section */}
          <div className="flex flex-col items-center justify-center mb-12">
            <h1 className="text-4xl font-bold mb-8 text-center text-foreground">Emergency SOS Alert</h1>

            <div className="relative mb-8">
              {!sosTriggered ? (
                <>
                  {confirmSOS ? (
                    <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm">
                      <h2 className="text-2xl font-bold text-center mb-4 text-foreground">Confirm SOS Alert</h2>
                      <p className="text-center text-gray-600 mb-6">
                        This will immediately alert emergency responders and your emergency contacts.
                      </p>
                      <div className="flex gap-4">
                        <button
                          onClick={handleConfirmSOS}
                          className="flex-1 bg-primary text-white py-3 rounded font-semibold hover:bg-primary-light transition-colors"
                        >
                          Confirm Alert
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex-1 bg-gray-300 text-foreground py-3 rounded font-semibold hover:bg-gray-400 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={handleSOSClick}
                      className="w-64 h-64 rounded-full bg-primary hover:bg-primary-light transition-all transform hover:scale-105 shadow-lg flex items-center justify-center active:scale-95"
                    >
                      <span className="text-6xl font-black text-white">SOS</span>
                    </button>
                  )}
                </>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm text-center">
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">✓</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-2 text-green-600">Alert Sent!</h2>
                  <p className="text-gray-600 mb-4">Emergency responders have been notified of your location.</p>
                  <p className="text-lg font-semibold text-foreground">Responders arriving in {countdown} seconds...</p>
                </div>
              )}
            </div>
          </div>

          {/* Location Information */}
          {location && (
            <div className="bg-white rounded-lg border border-border p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Your Location</h2>
              <p className="text-gray-600">
                Latitude: <span className="font-semibold">{location.lat.toFixed(4)}</span>
              </p>
              <p className="text-gray-600">
                Longitude: <span className="font-semibold">{location.lng.toFixed(4)}</span>
              </p>
            </div>
          )}

          {locationError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded text-red-700">{locationError}</div>
          )}

          {/* First Aid Tips */}
          <div className="bg-white rounded-lg border border-border p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">First Aid Tips</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span className="text-gray-700">Stay calm and keep your phone with you</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span className="text-gray-700">Move to a safe location if possible</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span className="text-gray-700">Follow instructions from emergency personnel</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span className="text-gray-700">Keep your medical profile updated with important information</span>
              </li>
            </ul>
          </div>

          {/* Emergency Contacts */}
          {lastAlert && lastAlert.emergencyContacts && (
            <div className="bg-white rounded-lg border border-border p-6">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Emergency Contacts Notified</h2>
              <div className="space-y-3">
                {lastAlert.emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-secondary rounded">
                    <div>
                      <p className="font-semibold text-foreground">{contact.name}</p>
                      <p className="text-sm text-gray-600">{contact.phone}</p>
                    </div>
                    <span className="text-green-600 font-semibold">✓ Notified</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
