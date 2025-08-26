"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Plus, 
  Upload, 
  Download, 
  FileText, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Send,
  Eye,
  Edit,
  Trash2,
  Building,
  TrendingUp,
  DollarSign,
  BarChart3
} from "lucide-react"
import { Search, Filter } from "lucide-react"

export default function GSTFilingPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [selectedPeriod, setSelectedPeriod] = useState("current")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const filings = [
    { 
      id: "GSTR1-2024-01", 
      type: "GSTR-1", 
      period: "January 2024", 
      dueDate: "2024-02-11", 
      status: "Filed", 
      filedDate: "2024-02-08",
      amount: "₹45,000"
    },
    { 
      id: "GSTR3B-2024-01", 
      type: "GSTR-3B", 
      period: "January 2024", 
      dueDate: "2024-02-20", 
      status: "Pending", 
      filedDate: null,
      amount: "₹12,000"
    },
    { 
      id: "GSTR1-2023-12", 
      type: "GSTR-1", 
      period: "December 2023", 
      dueDate: "2024-01-11", 
      status: "Overdue", 
      filedDate: null,
      amount: "₹38,000"
    },
  ]

  const stats = [
    { title: "Total Tax Collected", value: "₹95,000", icon: DollarSign, color: "bg-green-500", change: "+8%" },
    { title: "Pending Filings", value: "2", icon: Clock, color: "bg-yellow-500", change: "-1" },
    { title: "Filed This Month", value: "1", icon: CheckCircle, color: "bg-blue-500", change: "+1" },
    { title: "Compliance Rate", value: "85%", icon: BarChart3, color: "bg-purple-500", change: "+5%" },
  ]

  const upcomingDeadlines = [
    { type: "GSTR-3B", period: "February 2024", dueDate: "2024-03-20", daysLeft: 15 },
    { type: "GSTR-1", period: "February 2024", dueDate: "2024-03-11", daysLeft: 6 },
    { type: "Annual Return", period: "FY 2023-24", dueDate: "2024-12-31", daysLeft: 280 },
  ]

  return (
    // Page background + container like Expenses tab
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className={`relative mx-auto max-w-7xl p-6 space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Animated Background -> invoice/expenses palette */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" />
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-purple-500/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-green-500/10 rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
        </div>

        {/* Header -> expenses-style gradient + layout */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative px-8 py-6 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              {/* Left block with title + badges */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                      GST Filing
                    </h1>
                    <p className="text-blue-100 text-lg">Manage your GST returns and compliance</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2">
                    {filings.length} Filings
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-100 border-emerald-300/30 backdrop-blur-sm px-4 py-2">
                    Pending: {filings.filter(f => f.status === 'Pending').length}
                  </Badge>
                </div>
              </div>

              {/* Right actions */}
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="bg-white/90 text-blue-600 hover:bg-white rounded-2xl h-12 px-4">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">Current Period</SelectItem>
                    <SelectItem value="previous">Previous Period</SelectItem>
                    <SelectItem value="all">All Periods</SelectItem>
                  </SelectContent>
                </Select>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                      <Plus className="w-4 h-4 mr-2" />
                      New Filing
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create New GST Filing</DialogTitle>
                      <DialogDescription>
                        Start a new GST return filing process.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="filing-type">Filing Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="gstr1">GSTR-1</SelectItem>
                              <SelectItem value="gstr3b">GSTR-3B</SelectItem>
                              <SelectItem value="gstr9">GSTR-9 (Annual)</SelectItem>
                              <SelectItem value="gstr9c">GSTR-9C</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="period">Tax Period</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select period" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="feb2024">February 2024</SelectItem>
                              <SelectItem value="jan2024">January 2024</SelectItem>
                              <SelectItem value="dec2023">December 2023</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Additional notes or description..." />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700">
                        Start Filing
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards -> expenses-style white cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={stat.title} className={`bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-500 ${isVisible ? 'animate-slide-up' : ''}`} style={{ animationDelay: `${index * 80}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600">{stat.title}</p>
                    <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                    <p className={`text-xs ${String(stat.change).startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change} from last period
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Upcoming Deadlines -> title to blue/purple gradient */}
        <Card className="backdrop-blur-sm bg-white/80 border-white/50 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-blue-600" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription>Important filing deadlines you need to track</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline, index) => (
                <Card key={index} className={`backdrop-blur-sm bg-white/50 border-white/50 hover:shadow-lg transition-all duration-300 ${isVisible ? 'animate-slide-up' : ''}`} style={{animationDelay: `${index * 100 + 600}ms`}}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{deadline.type}</h3>
                        <p className="text-sm text-gray-600">{deadline.period}</p>
                        <p className="text-sm text-gray-500">Due: {deadline.dueDate}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={deadline.daysLeft <= 7 ? "destructive" : deadline.daysLeft <= 15 ? "secondary" : "outline"}>
                          {deadline.daysLeft} days left
                        </Badge>
                        <p className="text-sm text-gray-500 mt-1">
                          {deadline.daysLeft <= 7 ? "Urgent" : deadline.daysLeft <= 15 ? "Soon" : "Upcoming"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Filing History -> title to blue/purple gradient */}
        <Card className="backdrop-blur-sm bg-white/80 border-white/50 shadow-xl">
          <CardHeader>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div>
                <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Filing History
                </CardTitle>
                <CardDescription>
                  Track all your GST return submissions
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-white/70 backdrop-blur-sm border-white/50">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data
                </Button>
                <Button variant="outline" size="sm" className="bg-white/70 backdrop-blur-sm border-white/50">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="bg-gray-100/70 backdrop-blur-sm">
                <TabsTrigger value="all">All Filings</TabsTrigger>
                <TabsTrigger value="filed">Filed</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="overdue">Overdue</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="space-y-4">
                <div className="rounded-lg border border-white/50 bg-white/50 backdrop-blur-sm overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50/50">
                        <TableHead>Filing ID</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Period</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Filed Date</TableHead>
                        <TableHead>Tax Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filings.map((filing) => (
                        <TableRow key={filing.id} className="hover:bg-white/50 transition-colors">
                          <TableCell className="font-medium">{filing.id}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{filing.type}</Badge>
                          </TableCell>
                          <TableCell>{filing.period}</TableCell>
                          <TableCell>{filing.dueDate}</TableCell>
                          <TableCell>{filing.filedDate || "-"}</TableCell>
                          <TableCell>{filing.amount}</TableCell>
                          <TableCell>
                            <Badge variant={
                              filing.status === 'Filed' ? 'default' :
                              filing.status === 'Pending' ? 'secondary' :
                              'destructive'
                            }>
                              {filing.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-3 h-3" />
                              </Button>
                              {filing.status !== 'Filed' && (
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-3 h-3" />
                                </Button>
                              )}
                              {filing.status === 'Filed' && (
                                <Button variant="ghost" size="sm">
                                  <Download className="w-3 h-3" />
                                </Button>
                              )}
                              {filing.status === 'Pending' && (
                                <Button variant="ghost" size="sm">
                                  <Send className="w-3 h-3" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
