"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"

export interface Business {
  id: string
  name: string
  gst: string
  location: string
  turnover: string
  iconColor: string
  bgColor: string
  iconBgColor: string
  gstFiled: string
  dueDate: string
  status: string
}

interface BusinessContextType {
  selectedBusiness: Business
  setSelectedBusiness: (business: Business) => void
  businessData: Business[]
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined)

// Business data
export const businessData: Business[] = [
  {
    id: "acme",
    name: "Acme Enterprises",
    gst: "29AABCU9603R1ZX",
    location: "Mumbai, Maharashtra",
    turnover: "₹2.5Cr",
    iconColor: "blue",
    bgColor: "bg-blue-100",
    iconBgColor: "text-blue-600",
    gstFiled: "3/3",
    dueDate: "Dec 20, 2024",
    status: "Active"
  },
  {
    id: "xyz",
    name: "XYZ Corp",
    gst: "27AABCX1234R1ZY",
    location: "Delhi, NCR",
    turnover: "₹1.8Cr",
    iconColor: "purple",
    bgColor: "bg-purple-100",
    iconBgColor: "text-purple-600",
    gstFiled: "2/3",
    dueDate: "Dec 22, 2024",
    status: "Active"
  },
  {
    id: "tech",
    name: "Tech Solutions Ltd",
    gst: "36AABCT5678R1ZA",
    location: "Hyderabad, Telangana",
    turnover: "₹3.2Cr",
    iconColor: "emerald",
    bgColor: "bg-emerald-100",
    iconBgColor: "text-emerald-600",
    gstFiled: "3/3",
    dueDate: "Dec 18, 2024",
    status: "Active"
  }
]

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [selectedBusiness, setSelectedBusiness] = useState<Business>(businessData[0])

  return (
    <BusinessContext.Provider value={{ selectedBusiness, setSelectedBusiness, businessData }}>
      {children}
    </BusinessContext.Provider>
  )
}

export function useBusiness() {
  const context = useContext(BusinessContext)
  if (context === undefined) {
    throw new Error("useBusiness must be used within a BusinessProvider")
  }
  return context
}
