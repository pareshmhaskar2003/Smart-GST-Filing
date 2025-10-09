"use client"

import { useState, useEffect, Suspense } from "react"
import { 
  FilePlus, 
  Upload, 
  BarChart2, 
  Bell, 
  MessageSquare, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Calendar,
  Users,
  FileText,
  ArrowRight,
  Sparkles,
  Clock,
  AlertCircle
} from "lucide-react"
import { useUser } from "@clerk/nextjs"
import { useBusiness } from "@/contexts/business-context"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const { user } = useUser();
  const { selectedBusiness } = useBusiness();

  useEffect(() => {
    setIsVisible(true)
    
    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    
    return () => clearInterval(timer)
  }, [])

  const userName = user?.firstName || user?.fullName || "Smart GST User";
  const greeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    return "Good Evening"
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative space-y-8 p-4 md:p-6 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"></div>
            <div className="absolute top-8 right-12 w-1 h-1 bg-white rounded-full animate-pulse"></div>
            <div className="absolute bottom-6 left-12 w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
          </div>
          
          <div className="relative px-6 md:px-8 py-8 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                  <span className="text-sm font-medium text-blue-100">{greeting()}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
                  Welcome back, {userName}!
                </h1>
                <p className="text-white/90 text-lg md:text-xl font-medium mb-4">
                  Manage your GST invoices, track expenses, and file returns seamlessly.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white/80">{selectedBusiness?.name || "No Business Selected"}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white/80">GSTIN: {selectedBusiness?.gst || "—"}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-white/80 text-sm">
                  {currentTime.toLocaleDateString('en-IN', { 
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="text-white text-lg font-semibold">
                  {currentTime.toLocaleTimeString('en-IN', { 
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Summary Data Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            {
              title: "GST Filed",
              value: selectedBusiness?.gstFiled ?? '0/0',
              icon: FileText,
              color: "blue",
              bgColor: "bg-blue-50",
              iconColor: "text-blue-600",
              trend: "+2 this month",
              trendIcon: TrendingUp,
              trendColor: "text-green-600"
            },
            {
              title: "Annual Turnover",
              value: selectedBusiness?.turnover ?? '₹0',
              icon: DollarSign,
              color: "green",
              bgColor: "bg-green-50",
              iconColor: "text-green-600",
              trend: "+12.5%",
              trendIcon: TrendingUp,
              trendColor: "text-green-600"
            },
            {
              title: "Total Invoices",
              value: (selectedBusiness as any)?.totalInvoices ?? '156',
              icon: Upload,
              color: "purple",
              bgColor: "bg-purple-50",
              iconColor: "text-purple-600",
              trend: "+8 today",
              trendIcon: TrendingUp,
              trendColor: "text-green-600"
            },
            {
              title: "GST Status",
              value: selectedBusiness?.status ?? 'Active',
              icon: BarChart2,
              color: "indigo",
              bgColor: "bg-indigo-50",
              iconColor: "text-indigo-600",
              trend: "All compliant",
              trendIcon: TrendingUp,
              trendColor: "text-green-600"
            }
          ].map((card, index) => (
            <div
              key={card.title}
              className={`group bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl rounded-2xl p-5 transition-all duration-300 hover:scale-105 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-3 rounded-xl ${card.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                      <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                      <p className="text-xl font-bold text-gray-900">{card.value}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <card.trendIcon className={`w-3 h-3 ${card.trendColor}`} />
                    <span className={`font-medium ${card.trendColor}`}>{card.trend}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Quick Actions */}
        <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <span className="text-sm text-gray-500">Choose an action to get started</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              {
                icon: FilePlus,
                label: "Add Invoice",
                description: "Create new invoice",
                color: "blue",
                action: () => alert('Add Invoice clicked!')
              },
              {
                icon: Upload,
                label: "Upload Invoice",
                description: "Import documents",
                color: "green",
                isFileInput: true
              },
              {
                icon: BarChart2,
                label: "GST Report",
                description: "Download reports",
                color: "purple",
                action: () => {
                  const csv = 'Invoice No,Client,Amount\nINV-001,ABC Corp,1000\nINV-002,XYZ Ltd,2000';
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'gst-report.csv';
                  a.click();
                  URL.revokeObjectURL(url);
                }
              },
              {
                icon: Bell,
                label: "Set Reminder",
                description: "Filing alerts",
                color: "orange",
                action: () => {
                  if (window.Notification) {
                    if (Notification.permission === 'granted') {
                      new Notification('GST Filing Reminder', { body: 'Don\'t forget to file your GST returns!' });
                    } else if (Notification.permission !== 'denied') {
                      Notification.requestPermission().then(permission => {
                        if (permission === 'granted') {
                          new Notification('GST Filing Reminder', { body: 'Don\'t forget to file your GST returns!' });
                        }
                      });
                    }
                  } else {
                    alert('Notifications are not supported in this browser.');
                  }
                }
              },
              {
                icon: MessageSquare,
                label: "AI Assistant",
                description: "Get help",
                color: "indigo",
                action: () => alert('Open AI Assistant dialog (implement actual dialog/modal for production)')
              }
            ].map((action, index) => (
              action.isFileInput ? (
                <label
                  key={action.label}
                  className="group relative bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 border border-green-200 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                      <action.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-green-900 text-sm">{action.label}</div>
                      <div className="text-xs text-green-600">{action.description}</div>
                    </div>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    onChange={e => {
                      if (e.target.files && e.target.files[0]) {
                        alert(`Invoice uploaded: ${e.target.files[0].name}`)
                      }
                    }}
                  />
                </label>
              ) : (
                <button
                  key={action.label}
                  onClick={action.action}
                  className={`group relative bg-gradient-to-br ${
                    action.color === 'blue' ? 'from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-blue-200' :
                    action.color === 'purple' ? 'from-purple-50 to-violet-50 hover:from-purple-100 hover:to-violet-100 border-purple-200' :
                    action.color === 'orange' ? 'from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-orange-200' :
                    'from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border-indigo-200'
                  } border rounded-xl p-4 transition-all duration-200 hover:scale-105 hover:shadow-md`}
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className={`p-2 rounded-lg transition-colors ${
                      action.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-200' :
                      action.color === 'purple' ? 'bg-purple-100 group-hover:bg-purple-200' :
                      action.color === 'orange' ? 'bg-orange-100 group-hover:bg-orange-200' :
                      'bg-indigo-100 group-hover:bg-indigo-200'
                    }`}>
                      <action.icon className={`w-5 h-5 ${
                        action.color === 'blue' ? 'text-blue-600' :
                        action.color === 'purple' ? 'text-purple-600' :
                        action.color === 'orange' ? 'text-orange-600' :
                        'text-indigo-600'
                      }`} />
                    </div>
                    <div>
                      <div className={`font-medium text-sm ${
                        action.color === 'blue' ? 'text-blue-900' :
                        action.color === 'purple' ? 'text-purple-900' :
                        action.color === 'orange' ? 'text-orange-900' :
                        'text-indigo-900'
                      }`}>{action.label}</div>
                      <div className={`text-xs ${
                        action.color === 'blue' ? 'text-blue-600' :
                        action.color === 'purple' ? 'text-purple-600' :
                        action.color === 'orange' ? 'text-orange-600' :
                        'text-indigo-600'
                      }`}>{action.description}</div>
                    </div>
                  </div>
                </button>
              )
            ))}
          </div>
        </div>

        {/* Enhanced Main Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Invoices */}
          <Suspense fallback={
            <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg rounded-2xl p-6">
              <Skeleton className="h-6 w-32 mb-4" />
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-3 rounded-lg border">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          }>
            <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Recent Invoices
                </h3>
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { id: "INV-001", client: "ABC Corp", amount: "₹1,000", status: "Processed", statusColor: "green", bgColor: "bg-green-50" },
                  { id: "INV-002", client: "XYZ Ltd", amount: "₹2,000", status: "Pending", statusColor: "yellow", bgColor: "bg-amber-50" },
                  { id: "INV-003", client: "DEF Pvt Ltd", amount: "₹1,500", status: "Filed", statusColor: "blue", bgColor: "bg-blue-50" }
                ].map((invoice, index) => (
                  <div
                    key={invoice.id}
                    className={`group flex items-center justify-between p-4 ${invoice.bgColor} rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer border border-transparent hover:border-gray-200`}
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{invoice.id} - {invoice.client}</p>
                      <p className="text-xs text-gray-600 mt-1">Amount: {invoice.amount}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        invoice.statusColor === 'green' ? 'bg-green-100 text-green-700' :
                        invoice.statusColor === 'yellow' ? 'bg-amber-100 text-amber-800' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {invoice.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Suspense>

          {/* GST Filing Status */}
          <Suspense fallback={
            <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg rounded-2xl p-6">
              <Skeleton className="h-6 w-32 mb-4" />
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-3 rounded-lg border">
                    <Skeleton className="h-4 w-20 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                ))}
              </div>
            </div>
          }>
            <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  GST Filing Status
                </h3>
                <button className="text-sm text-purple-600 hover:text-purple-800 font-medium flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { type: "GSTR-1", due: "11th of next month", status: "Pending", statusColor: "yellow", icon: Clock },
                  { type: "GSTR-3B", due: "20th of next month", status: "Filed", statusColor: "green", icon: FileText },
                  { type: "GSTR-9", due: "31st December", status: "Overdue", statusColor: "red", icon: AlertCircle }
                ].map((filing, index) => (
                  <div
                    key={filing.type}
                    className={`group flex items-center justify-between p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer border border-transparent hover:border-gray-200 ${
                      filing.statusColor === 'yellow' ? 'bg-amber-50' :
                      filing.statusColor === 'green' ? 'bg-green-50' :
                      'bg-red-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <filing.icon className={`w-4 h-4 ${
                        filing.statusColor === 'yellow' ? 'text-amber-600' :
                        filing.statusColor === 'green' ? 'text-green-600' :
                        'text-red-600'
                      }`} />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{filing.type}</p>
                        <p className="text-xs text-gray-600">Due: {filing.due}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      filing.statusColor === 'yellow' ? 'bg-amber-100 text-amber-800' :
                      filing.statusColor === 'green' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {filing.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Suspense>

          {/* Quick Stats */}
          <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Quick Stats
              </h3>
            </div>
            <div className="space-y-4">
              {[
                { label: "This Month Revenue", value: "₹45,680", change: "+15.2%", changeColor: "text-green-600" },
                { label: "Pending Payments", value: "₹12,450", change: "-8.1%", changeColor: "text-red-600" },
                { label: "Tax Saved", value: "₹3,240", change: "+22.5%", changeColor: "text-green-600" },
                { label: "Compliance Score", value: "94%", change: "+5%", changeColor: "text-green-600" }
              ].map((stat, index) => (
                <div key={stat.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                  <span className={`text-xs font-semibold ${stat.changeColor} flex items-center gap-1`}>
                    {stat.change.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Notifications Section */}
        <div className="bg-white/95 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-600" />
              Recent Notifications
              <span className="ml-2 px-2 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">3</span>
            </h3>
            <button className="text-sm text-orange-600 hover:text-orange-800 font-medium flex items-center gap-1">
              Mark All Read <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: AlertCircle,
                title: "GST Filing due soon",
                description: "GSTR-1 filing deadline approaching",
                time: "2 days ago",
                priority: "high",
                bgColor: "bg-red-50",
                iconColor: "text-red-500",
                borderColor: "border-red-200"
              },
              {
                icon: FileText,
                title: "New invoice processed",
                description: "Invoice INV-004 has been successfully processed",
                time: "1 week ago",
                priority: "medium",
                bgColor: "bg-green-50",
                iconColor: "text-green-600",
                borderColor: "border-green-200"
              },
              {
                icon: Sparkles,
                title: "AI Assistant available",
                description: "Get help with your GST queries using our AI assistant",
                time: "3 days ago",
                priority: "low",
                bgColor: "bg-purple-50",
                iconColor: "text-purple-600",
                borderColor: "border-purple-200"
              }
            ].map((notification, index) => (
              <div
                key={notification.title}
                className={`group relative ${notification.bgColor} ${notification.borderColor} border rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md`}
              >
                {notification.priority === 'high' && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                )}
                
                <div className="flex items-start gap-3">
                  <div className={`p-2 bg-white rounded-lg shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                    <notification.icon className={`w-4 h-4 ${notification.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{notification.title}</p>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notification.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">{notification.time}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        notification.priority === 'high' ? 'bg-red-100 text-red-700' :
                        notification.priority === 'medium' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {notification.priority}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
