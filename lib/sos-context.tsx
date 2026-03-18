"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface SOSAlert {
  id: string
  userId: string
  latitude: number
  longitude: number
  status: "active" | "acknowledged" | "resolved"
  createdAt: string
  medicalProfile?: {
    bloodGroup?: string
    allergies?: string
    conditions?: string
    medications?: string
  }
  emergencyContacts?: Array<{
    name: string
    phone: string
  }>
}

interface SOSContextType {
  alerts: SOSAlert[]
  lastAlert: SOSAlert | null
  addAlert: (alert: SOSAlert) => void
  updateAlertStatus: (alertId: string, status: "acknowledged" | "resolved") => void
  getAlertById: (id: string) => SOSAlert | undefined
}

const SOSContext = createContext<SOSContextType | undefined>(undefined)

export function SOSProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<SOSAlert[]>([])
  const [lastAlert, setLastAlert] = useState<SOSAlert | null>(null)

  const addAlert = (alert: SOSAlert) => {
    setAlerts((prev) => [...prev, alert])
    setLastAlert(alert)
  }

  const updateAlertStatus = (alertId: string, status: "acknowledged" | "resolved") => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, status } : alert)))
  }

  const getAlertById = (id: string) => {
    return alerts.find((alert) => alert.id === id)
  }

  return (
    <SOSContext.Provider value={{ alerts, lastAlert, addAlert, updateAlertStatus, getAlertById }}>
      {children}
    </SOSContext.Provider>
  )
}

export function useSOS() {
  const context = useContext(SOSContext)
  if (context === undefined) {
    throw new Error("useSOS must be used within a SOSProvider")
  }
  return context
}
