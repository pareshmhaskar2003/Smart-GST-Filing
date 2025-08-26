"use client"

import { useState, useEffect } from "react"
import { FilePlus, Upload, BarChart2, Bell, MessageSquare } from "lucide-react"
import { useUser } from "@clerk/nextjs"
import { useBusiness } from "@/contexts/business-context"

export default function DashboardPage() {
  const [isVisible, setIsVisible] = useState(false)
  const { user } = useUser();
  const { selectedBusiness } = useBusiness();

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const userName = user?.firstName || user?.fullName || "Lucky Prajapati ";
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="relative space-y-8 p-6">
        {/* Header (client-style colored background) */}
        <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative px-8 py-6 text-white">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Welcome back, {userName}!</h1>
            <p className="text-white/90 text-lg md:text-xl font-medium mb-2">Manage your GST invoices, track expenses, and file returns seamlessly.</p>
            <div className="text-white/80 text-base font-medium mt-2">{selectedBusiness.name} • GSTIN: {selectedBusiness.gst}</div>
          </div>
        </div>

        {/* Summary Data Cards (keep these; quick actions are below) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-white/90 backdrop-blur-sm border-0 shadow rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50">
              <FilePlus className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">GST Filed</p>
              <p className="text-lg font-semibold text-gray-900">{selectedBusiness?.gstFiled ?? '0/0'}</p>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm border-0 shadow rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50">
              <BarChart2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Annual Turnover</p>
              <p className="text-lg font-semibold text-gray-900">{selectedBusiness?.turnover ?? '—'}</p>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm border-0 shadow rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50">
              <Upload className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Invoices</p>
              <p className="text-lg font-semibold text-gray-900">{(selectedBusiness as any)?.totalInvoices ?? '156'}</p>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm border-0 shadow rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">GST Status</p>
              <p className="text-lg font-semibold text-gray-900">{selectedBusiness?.status ?? '—'}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions Row */}
        <div className="flex flex-wrap gap-4 justify-center mt-2">
          <button className="flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 rounded-xl font-medium shadow-sm transition-all" onClick={() => alert('Add Invoice clicked!')}>
            <FilePlus className="w-5 h-5 text-blue-500" /> Add Invoice
          </button>
          <label className="flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 rounded-xl font-medium shadow-sm transition-all cursor-pointer">
            <Upload className="w-5 h-5 text-blue-500" /> Upload Invoice
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={e => { if (e.target.files && e.target.files[0]) { alert(`Invoice uploaded: ${e.target.files[0].name}`) }}} />
          </label>
          <button className="flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 rounded-xl font-medium shadow-sm transition-all" onClick={() => { const csv = 'Invoice No,Client,Amount\nINV-001,ABC Corp,1000\nINV-002,XYZ Ltd,2000'; const blob = new Blob([csv], { type: 'text/csv' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'gst-report.csv'; a.click(); URL.revokeObjectURL(url); }}>
            <BarChart2 className="w-5 h-5 text-blue-500" /> GST Report
          </button>
          <button className="flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 rounded-xl font-medium shadow-sm transition-all" onClick={() => { if (window.Notification) { if (Notification.permission === 'granted') { new Notification('GST Filing Reminder', { body: 'Don\'t forget to file your GST returns!' }); } else if (Notification.permission !== 'denied') { Notification.requestPermission().then(permission => { if (permission === 'granted') { new Notification('GST Filing Reminder', { body: 'Don\'t forget to file your GST returns!' }); } }); } } else { alert('Notifications are not supported in this browser.'); } }}>
            <Bell className="w-5 h-5 text-blue-500" /> Set Reminder
          </button>
          <button className="flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 rounded-xl font-medium shadow-sm transition-all" onClick={() => { alert('Open AI Assistant dialog (implement actual dialog/modal for production)'); }}>
            <MessageSquare className="w-5 h-5 text-blue-500" /> Chat with AI
          </button>
        </div>

        {/* Main Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Recent Invoices */}
          <div className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl p-6 flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Invoices</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">INV-001 - ABC Corp</p>
                  <p className="text-xs text-gray-600">Amount: ₹1,000</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Processed</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">INV-002 - XYZ Ltd</p>
                  <p className="text-xs text-gray-600">Amount: ₹2,000</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">Pending</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">INV-003 - DEF Pvt Ltd</p>
                  <p className="text-xs text-gray-600">Amount: ₹1,500</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">Filed</span>
              </div>
            </div>
          </div>

          {/* GST Filing Status */}
          <div className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl p-6 flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 mb-4">GST Filing Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">GSTR-1</p>
                  <p className="text-xs text-gray-600">Due: 11th of next month</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">Pending</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">GSTR-3B</p>
                  <p className="text-xs text-gray-600">Due: 20th of next month</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Filed</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">GSTR-9</p>
                  <p className="text-xs text-gray-600">Due: 31st December</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">Overdue</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Notifications Full Width */}
        <div className="mt-6">
          <div className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl p-6 flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Bell className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">GST Filing due soon</p>
                  <p className="text-xs text-gray-600">2 days ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <FilePlus className="w-4 h-4 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">New invoice processed</p>
                  <p className="text-xs text-gray-600">1 week ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <MessageSquare className="w-4 h-4 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">AI Assistant available</p>
                  <p className="text-xs text-gray-600">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
