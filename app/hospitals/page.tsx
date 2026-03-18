"use client"

import { useState, useEffect } from "react"
import ProtectedRoute from "@/components/protected-route"

interface Hospital {
  id: string
  name: string
  distance: number
  rating: number
  address: string
  phone: string
  lat: number
  lng: number
  beds: number
  emergency24h: boolean
}

const mockHospitals: Hospital[] = [
  {
    id: "1",
    name: "City General Hospital",
    distance: 2.3,
    rating: 4.8,
    address: "123 Medical Ave, Downtown",
    phone: "+1-555-0100",
    lat: 40.7128,
    lng: -74.006,
    beds: 500,
    emergency24h: true,
  },
  {
    id: "2",
    name: "Saint Mary Medical Center",
    distance: 3.5,
    rating: 4.6,
    address: "456 Health St, Midtown",
    phone: "+1-555-0101",
    lat: 40.758,
    lng: -73.9855,
    beds: 350,
    emergency24h: true,
  },
  {
    id: "3",
    name: "Mercy Hospital",
    distance: 4.1,
    rating: 4.7,
    address: "789 Care Blvd, North End",
    phone: "+1-555-0102",
    lat: 40.7614,
    lng: -73.9776,
    beds: 420,
    emergency24h: true,
  },
  {
    id: "4",
    name: "Advanced Medical Clinic",
    distance: 5.2,
    rating: 4.5,
    address: "321 Wellness Rd, Uptown",
    phone: "+1-555-0103",
    lat: 40.7489,
    lng: -73.968,
    beds: 250,
    emergency24h: false,
  },
]

export default function HospitalsPage() {
  const [hospitals] = useState<Hospital[]>(mockHospitals)
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(mockHospitals[0])
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [radius, setRadius] = useState(10)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      })
    }
  }, [])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-foreground">Nearby Hospitals</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Area */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-border shadow-md overflow-hidden h-96 lg:h-full flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="mb-4">
                    <svg
                      className="w-16 h-16 mx-auto text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 20l-5.447-2.724A1 1 0 003 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6.553 3.276A1 1 0 0021 20.382V9.618a1 1 0 00-1.447-.894L15 12m-6 0l6-3.618"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-medium">Google Maps Integration</p>
                  <p className="text-sm text-gray-400 mt-2">Add GOOGLE_MAPS_API_KEY to enable</p>
                  {location && (
                    <p className="text-xs mt-4 text-gray-400">
                      Your location: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Hospitals List */}
            <div className="bg-white rounded-lg border border-border shadow-md p-6 h-fit">
              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-2">Search Radius: {radius} km</label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {hospitals.map((hospital) => (
                  <button
                    key={hospital.id}
                    onClick={() => setSelectedHospital(hospital)}
                    className={`w-full text-left p-3 rounded border transition-colors ${
                      selectedHospital?.id === hospital.id
                        ? "bg-red-50 border-primary"
                        : "bg-secondary border-border hover:border-primary"
                    }`}
                  >
                    <h3 className="font-semibold text-foreground text-sm">{hospital.name}</h3>
                    <p className="text-xs text-gray-600 mt-1">{hospital.distance} km away</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-yellow-400">★</span>
                      <span className="text-xs text-gray-600">{hospital.rating}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Hospital Details */}
          {selectedHospital && (
            <div className="mt-6 bg-white rounded-lg border border-border shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{selectedHospital.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{selectedHospital.address}</p>
                  <a
                    href={`tel:${selectedHospital.phone}`}
                    className="text-primary text-sm font-semibold hover:text-primary-light"
                  >
                    {selectedHospital.phone}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Distance</p>
                  <p className="text-2xl font-bold text-primary">{selectedHospital.distance} km</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Rating</p>
                  <p className="text-2xl font-bold text-primary flex items-center gap-1">
                    <span>★</span> {selectedHospital.rating}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Emergency</p>
                  <p
                    className={`text-lg font-semibold ${selectedHospital.emergency24h ? "text-green-600" : "text-gray-600"}`}
                  >
                    {selectedHospital.emergency24h ? "24/7 Available" : "Limited"}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(selectedHospital.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary text-white py-2 rounded font-semibold hover:bg-primary-light transition-colors text-center"
                >
                  Get Directions
                </a>
                <a
                  href={`tel:${selectedHospital.phone}`}
                  className="flex-1 border border-primary text-primary py-2 rounded font-semibold hover:bg-red-50 transition-colors text-center"
                >
                  Call Hospital
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
