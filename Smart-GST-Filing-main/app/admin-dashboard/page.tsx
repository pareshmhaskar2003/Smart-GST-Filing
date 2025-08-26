"use client"

import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  Building,
  FileText,
  TrendingUp,
  AlertCircle,
  UserCheck,
  Clock,
  CheckCircle,
  XCircle,
  Shield,
  Globe,
  Crown,
  Zap,
  Database,
  Activity,
  DollarSign,
  Star,
} from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const recentSignups = [
  {
    id: "USR-001",
    name: "Rajesh Kumar",
    email: "rajesh@email.com",
    business: "Kumar Enterprises",
    signupDate: "Dec 15, 2024",
    status: "Active",
  },
  {
    id: "USR-002",
    name: "Priya Sharma",
    email: "priya@email.com",
    business: "Sharma Trading Co",
    signupDate: "Dec 14, 2024",
    status: "Pending",
  },
  {
    id: "USR-003",
    name: "Amit Patel",
    email: "amit@email.com",
    business: "Patel Industries",
    signupDate: "Dec 13, 2024",
    status: "Active",
  },
]

const filingStats = [
  { month: "Aug", success: 450, failed: 25 },
  { month: "Sep", success: 520, failed: 18 },
  { month: "Oct", success: 480, failed: 32 },
  { month: "Nov", success: 550, failed: 15 },
  { month: "Dec", success: 570, failed: 12 },
]

const usersByState = [
  { state: "Maharashtra", users: 2845, color: "#0088FE" },
  { state: "Gujarat", users: 2156, color: "#00C49F" },
  { state: "Karnataka", users: 1987, color: "#FFBB28" },
  { state: "Delhi", users: 1654, color: "#FF8042" },
  { state: "Others", users: 4205, color: "#8884D8" },
]

export default function AdminDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Enhanced Header - Alumni Connect Style */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-700"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
          <div className="relative px-8 py-10 text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <Avatar className="h-20 w-20 border-3 border-white/30 shadow-lg">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="bg-white/20 text-white text-2xl font-semibold backdrop-blur-sm">
                      AD
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-yellow-500 rounded-full p-1.5 border-2 border-white">
                    <Crown className="h-3 w-3 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tight">
                    Welcome back, Administrator! 👑
                  </h1>
                  <p className="text-indigo-100 text-lg font-medium">
                    Ready to manage and oversee the platform ecosystem?
                  </p>
                  <div className="flex items-center mt-3 space-x-3">
                    <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm px-3 py-1">
                      <span className="w-2 h-2 bg-indigo-300 rounded-full mr-2"></span>
                      System Administrator
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-100 border-yellow-300/30 backdrop-blur-sm px-3 py-1">
                      <Globe className="w-3 h-3 mr-2" />
                      Platform Manager
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block text-right">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <p className="text-indigo-100 text-sm font-medium">System Status</p>
                  <div className="flex items-center justify-end mt-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse shadow-lg shadow-green-400/50"></div>
                    <span className="text-white font-semibold">All Systems Operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards - Alumni Connect Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="group relative overflow-hidden bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="absolute top-4 right-4 w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <div className="text-3xl font-bold text-gray-900">12,847</div>
                <div className="flex items-center text-sm text-blue-600">
                  <span className="font-medium">+12%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="absolute top-4 right-4 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Building className="h-6 w-6 text-white" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Active Businesses</p>
                <div className="text-3xl font-bold text-gray-900">8,432</div>
                <div className="flex items-center text-sm text-emerald-600">
                  <span className="font-medium">+8%</span>
                  <span className="text-gray-500 ml-1">active this month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="absolute top-4 right-4 w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">GST Filings</p>
                <div className="text-3xl font-bold text-gray-900">45,231</div>
                <div className="flex items-center text-sm text-purple-600">
                  <span className="font-medium">This month</span>
                  <span className="text-gray-500 ml-1">total filings</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="absolute top-4 right-4 w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Platform Revenue</p>
                <div className="text-3xl font-bold text-gray-900">₹24.5L</div>
                <div className="flex items-center text-sm text-orange-600">
                  <span className="font-medium">+15%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions - User Style (5 actions) */}
        <Card className="bg-white border-0 shadow-sm rounded-xl">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-semibold text-gray-900">Quick Actions</CardTitle>
            <CardDescription className="text-gray-600">Instant admin actions for platform management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {/* Add Invoice */}
              <Button
                variant="outline"
                className="h-28 flex-col gap-3 bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 rounded-xl group"
                onClick={() => alert('Add Invoice clicked! (Implement navigation/modal as needed)')}
              >
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Add Invoice</span>
              </Button>

              {/* Upload Invoice */}
              <label className="h-28 flex flex-col gap-3 items-center justify-center bg-white border border-gray-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 rounded-xl group cursor-pointer">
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
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Building className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-emerald-700">Upload Invoice</span>
              </label>

              {/* GST Report (CSV) */}
              <Button
                variant="outline"
                className="h-28 flex-col gap-3 bg-white border-gray-200 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 rounded-xl group"
                onClick={() => {
                  // Example CSV data
                  const csv = 'Invoice No,Client,Amount\nINV-001,ABC Corp,1000\nINV-002,XYZ Ltd,2000';
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'gst-report.csv';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-purple-700">GST Report</span>
              </Button>

              {/* Set Reminder (Notification) */}
              <Button
                variant="outline"
                className="h-28 flex-col gap-3 bg-white border-gray-200 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 rounded-xl group"
                onClick={() => {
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
                }}
              >
                <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-orange-700">Set Reminder</span>
              </Button>

              {/* Chat with AI (Dialog) */}
              <Button
                variant="outline"
                className="h-28 flex-col gap-3 bg-white border-gray-200 hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-300 rounded-xl group"
                onClick={() => {
                  alert('Open AI Assistant dialog (implement actual dialog/modal for production)');
                }}
              >
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-700">Chat with AI</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Two Column Layout - Alumni Connect Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Signups */}
          <Card className="bg-white border-0 shadow-sm rounded-xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-900 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Recent Signups
                  </CardTitle>
                  <CardDescription className="text-gray-600">Latest user registrations</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentSignups.map((user) => (
                <div key={user.id} className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={`/placeholder-user.jpg`} />
                    <AvatarFallback className="bg-blue-100 text-blue-700 font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-sm text-gray-500 truncate">{user.business}</p>
                    <p className="text-xs text-gray-400">{user.signupDate}</p>
                  </div>
                  <Badge 
                    variant={user.status === "Active" ? "default" : "secondary"}
                    className="text-xs px-2 py-1"
                  >
                    {user.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* System Performance */}
          <Card className="bg-white border-0 shadow-sm rounded-xl">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-900 flex items-center">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                    System Performance
                  </CardTitle>
                  <CardDescription className="text-gray-600">Platform health and metrics</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-green-50 border border-green-100">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Server Uptime: 99.9%</p>
                  <p className="text-sm text-gray-600">All systems operational</p>
                  <Badge className="bg-green-100 text-green-700 text-xs mt-2 px-2 py-1">Excellent</Badge>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Database Performance</p>
                  <p className="text-sm text-gray-600">Response time: 45ms</p>
                  <Badge className="bg-blue-100 text-blue-700 text-xs mt-2 px-2 py-1">Optimal</Badge>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-orange-50 border border-orange-100">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">API Performance</p>
                  <p className="text-sm text-gray-600">12,847 requests/hour</p>
                  <Badge className="bg-orange-100 text-orange-700 text-xs mt-2 px-2 py-1">High Traffic</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section - Alumni Connect Style */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="bg-white border-0 shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">Filing Success Rate</CardTitle>
              <CardDescription className="text-gray-600">Monthly filing statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filingStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="success" fill="#10b981" name="Success" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="failed" fill="#ef4444" name="Failed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm rounded-xl">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">Users by State</CardTitle>
              <CardDescription className="text-gray-600">Geographic distribution of users</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={usersByState}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="users"
                    label={({ state, percent }) => `${state} ${((percent || 0) * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {usersByState.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
