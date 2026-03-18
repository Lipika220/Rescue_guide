"use client"

import { useSOS } from "@/lib/sos-context"
import ProtectedRoute from "@/components/protected-route"
import { useState } from "react"

export default function DashboardPage() {
  const { alerts } = useSOS()
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "acknowledged" | "resolved">("all")
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)

  const filteredAlerts = alerts.filter((alert) => {
    if (filterStatus === "all") return true
    return alert.status === filterStatus
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800"
      case "acknowledged":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const selectedAlertData = alerts.find((a) => a.id === selectedAlert)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Responder Dashboard</h1>
            <p className="text-gray-600">Monitor and respond to live SOS alerts</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">Total Alerts</p>
              <p className="text-3xl font-bold text-foreground">{alerts.length}</p>
            </div>
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">Active</p>
              <p className="text-3xl font-bold text-red-600">{alerts.filter((a) => a.status === "active").length}</p>
            </div>
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">Acknowledged</p>
              <p className="text-3xl font-bold text-yellow-600">
                {alerts.filter((a) => a.status === "acknowledged").length}
              </p>
            </div>
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {alerts.filter((a) => a.status === "resolved").length}
              </p>
            </div>
          </div>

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
                  <p className="text-lg font-medium">Live SOS Alerts Map</p>
                  <p className="text-sm text-gray-400 mt-2">Google Maps Integration Required</p>
                </div>
              </div>
            </div>

            {/* Alerts List & Filter */}
            <div className="bg-white rounded-lg border border-border shadow-md p-6 h-fit">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Alerts</h2>

              <div className="mb-4 space-y-2">
                {["all", "active", "acknowledged", "resolved"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status as any)}
                    className={`w-full text-left px-3 py-2 rounded capitalize font-medium transition-colors ${
                      filterStatus === status
                        ? "bg-primary text-white"
                        : "bg-secondary text-foreground hover:bg-gray-300"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredAlerts.length === 0 ? (
                  <p className="text-center text-gray-600 py-4">No alerts found</p>
                ) : (
                  filteredAlerts.map((alert) => (
                    <button
                      key={alert.id}
                      onClick={() => setSelectedAlert(alert.id)}
                      className={`w-full text-left p-3 rounded border transition-colors ${
                        selectedAlert === alert.id
                          ? "bg-red-50 border-primary"
                          : "bg-secondary border-border hover:border-primary"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="font-semibold text-sm text-foreground">Alert {alert.id}</p>
                          <p className="text-xs text-gray-600 mt-1">{new Date(alert.createdAt).toLocaleTimeString()}</p>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded capitalize ${getStatusBadgeColor(alert.status)}`}
                        >
                          {alert.status}
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Alert Details */}
          {selectedAlertData && (
            <div className="mt-6 bg-white rounded-lg border border-border shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-6 text-foreground">Alert Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Location */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Location</h3>
                  <p className="text-sm text-gray-600 mb-1">
                    Latitude: <span className="font-semibold">{selectedAlertData.latitude.toFixed(4)}</span>
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    Longitude: <span className="font-semibold">{selectedAlertData.longitude.toFixed(4)}</span>
                  </p>
                  <a
                    href={`https://www.google.com/maps?q=${selectedAlertData.latitude},${selectedAlertData.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm font-semibold hover:text-primary-light"
                  >
                    View on Maps →
                  </a>
                </div>

                {/* Status */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Status</h3>
                  <p
                    className={`text-sm font-semibold px-3 py-1 rounded capitalize inline-block ${getStatusBadgeColor(selectedAlertData.status)}`}
                  >
                    {selectedAlertData.status}
                  </p>
                  <p className="text-sm text-gray-600 mt-3">
                    Time: {new Date(selectedAlertData.createdAt).toLocaleString()}
                  </p>
                </div>

                {/* Medical Profile */}
                {selectedAlertData.medicalProfile && (
                  <div className="md:col-span-2 pt-4 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-3">Medical Profile</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedAlertData.medicalProfile.bloodGroup && (
                        <div>
                          <p className="text-sm text-gray-600">Blood Group</p>
                          <p className="font-semibold text-foreground">{selectedAlertData.medicalProfile.bloodGroup}</p>
                        </div>
                      )}
                      {selectedAlertData.medicalProfile.allergies && (
                        <div>
                          <p className="text-sm text-gray-600">Allergies</p>
                          <p className="font-semibold text-foreground">{selectedAlertData.medicalProfile.allergies}</p>
                        </div>
                      )}
                      {selectedAlertData.medicalProfile.conditions && (
                        <div>
                          <p className="text-sm text-gray-600">Conditions</p>
                          <p className="font-semibold text-foreground">{selectedAlertData.medicalProfile.conditions}</p>
                        </div>
                      )}
                      {selectedAlertData.medicalProfile.medications && (
                        <div>
                          <p className="text-sm text-gray-600">Medications</p>
                          <p className="font-semibold text-foreground">
                            {selectedAlertData.medicalProfile.medications}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Emergency Contacts */}
                {selectedAlertData.emergencyContacts && (
                  <div className="md:col-span-2 pt-4 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-3">Emergency Contacts</h3>
                    <div className="space-y-2">
                      {selectedAlertData.emergencyContacts.map((contact, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-secondary rounded">
                          <div>
                            <p className="font-semibold text-foreground">{contact.name}</p>
                            <p className="text-sm text-gray-600">{contact.phone}</p>
                          </div>
                          <a
                            href={`tel:${contact.phone}`}
                            className="text-primary font-semibold hover:text-primary-light"
                          >
                            Call
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-4">
                {selectedAlertData.status === "active" && (
                  <button className="flex-1 bg-yellow-500 text-white py-2 rounded font-semibold hover:bg-yellow-600 transition-colors">
                    Acknowledge Alert
                  </button>
                )}
                {selectedAlertData.status !== "resolved" && (
                  <button className="flex-1 bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition-colors">
                    Mark as Resolved
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
