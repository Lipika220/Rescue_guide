"use client"

import type React from "react"

import { useState } from "react"
import ProtectedRoute from "@/components/protected-route"

interface MedicalProfile {
  bloodGroup: string
  allergies: string
  conditions: string
  medications: string
  emergencyContacts: Array<{ name: string; phone: string }>
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<MedicalProfile>({
    bloodGroup: "",
    allergies: "",
    conditions: "",
    medications: "",
    emergencyContacts: [{ name: "", phone: "" }],
  })
  const [saved, setSaved] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  const handleEmergencyContactChange = (index: number, field: string, value: string) => {
    setProfile((prev) => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.map((contact, i) =>
        i === index ? { ...contact, [field]: value } : contact,
      ),
    }))
  }

  const addEmergencyContact = () => {
    setProfile((prev) => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, { name: "", phone: "" }],
    }))
  }

  const removeEmergencyContact = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Medical Profile</h1>

        {saved && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded text-green-700 text-sm">
            Profile saved successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Medical Information */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Medical Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Blood Group</label>
                <input
                  type="text"
                  name="bloodGroup"
                  value={profile.bloodGroup}
                  onChange={handleInputChange}
                  placeholder="e.g., O+, A-, B+"
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Allergies</label>
                <textarea
                  name="allergies"
                  value={profile.allergies}
                  onChange={handleInputChange}
                  placeholder="List any allergies (e.g., Penicillin, Peanuts)"
                  rows={3}
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Medical Conditions</label>
                <textarea
                  name="conditions"
                  value={profile.conditions}
                  onChange={handleInputChange}
                  placeholder="List any chronic conditions (e.g., Diabetes, Asthma)"
                  rows={3}
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Current Medications</label>
                <textarea
                  name="medications"
                  value={profile.medications}
                  onChange={handleInputChange}
                  placeholder="List current medications"
                  rows={3}
                  className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Emergency Contacts</h2>

            <div className="space-y-4">
              {profile.emergencyContacts.map((contact, index) => (
                <div key={index} className="flex gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1">Name</label>
                    <input
                      type="text"
                      value={contact.name}
                      onChange={(e) => handleEmergencyContactChange(index, "name", e.target.value)}
                      placeholder="Contact name"
                      className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
                    <input
                      type="tel"
                      value={contact.phone}
                      onChange={(e) => handleEmergencyContactChange(index, "phone", e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
                    />
                  </div>
                  {profile.emergencyContacts.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEmergencyContact(index)}
                      className="px-4 py-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={addEmergencyContact}
                className="mt-4 px-4 py-2 border border-primary text-primary rounded hover:bg-red-50 transition-colors font-medium"
              >
                + Add Contact
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded font-semibold hover:bg-primary-light transition-colors"
          >
            Save Profile
          </button>
        </form>
      </div>
    </ProtectedRoute>
  )
}
