"use client"

import { useEffect, useState, useMemo, useCallback } from "react"
import { useState, useMemo, useCallback, Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { PerformantChartContainer } from "@/components/ui/async-chart"
import {
  FileText, BarChart3, Download, Search, Filter, Mail, Printer,
  TrendingUp, TrendingDown, DollarSign, ShieldCheck, Eye, ChartPie, LineChart, File, ArrowRight
} from "lucide-react"
import { 
  useProgressiveDataLoading, 
  useIntersectionObserver,
  useChartPerformance
} from "@/hooks/use-chart-performance"
import { OptimizedBarChart, OptimizedPieChart } from "@/components/ui/optimized-charts"

type RecentReport = {
  id: string
  title: string
  date: string
  formats: string[]
  size: string
}

type SalesData = {
  month: string
  sales: number
  profit: number
  target: number
  date: string
}

type LedgerRow = {
  party: string
  opening: number
  sales: number
  received: number
  closing: number
  status: string
}

type MetricData = {
  title: string
  value: string
  change: string
  icon: any
  color: string
  rawValue: number
}

// Reactive data hook for reports
function useReportsData(reportType: string, fromDate: string, toDate: string, party: string) {
  // Base data that would typically come from API
  const rawData = useMemo(() => ({
    salesData: [
      { month: "Aug", sales: 500000, profit: 82000, target: 600000, date: "2024-08-01" },
      { month: "Sep", sales: 680000, profit: 91000, target: 650000, date: "2024-09-01" },
      { month: "Oct", sales: 610000, profit: 88000, target: 600000, date: "2024-10-01" },
      { month: "Nov", sales: 550000, profit: 82500, target: 580000, date: "2024-11-01" },
      { month: "Dec", sales: 480000, profit: 83000, target: 520000, date: "2024-12-01" },
    ] as SalesData[],
    ledgerData: [
      { party: "ABC Enterprises", opening: 25000, sales: 125000, received: 100000, closing: 50000, status: "Outstanding" },
      { party: "XYZ Corporation", opening: 15000, sales: 85000, received: 90000, closing: 10000, status: "Outstanding" },
      { party: "PQR Industries", opening: 30000, sales: 95000, received: 80000, closing: 45000, status: "Outstanding" },
      { party: "DEF Ltd", opening: 20000, sales: 75000, received: 65000, closing: 30000, status: "Outstanding" },
      { party: "GHI Corp", opening: 10000, sales: 55000, received: 50000, closing: 15000, status: "Outstanding" },
    ] as LedgerRow[],
    gstData: [
      { label: "IGST", value: 38, color: "#3b82f6", amount: 45600 },
      { label: "SGST", value: 38, color: "#22c55e", amount: 45600 },
      { label: "CGST", value: 21, color: "#f59e0b", amount: 25200 },
      { label: "CESS", value: 4, color: "#06b6d4", amount: 4800 },
    ],
  }), []);

  // Filter data based on selected filters
  const filteredData = useMemo(() => {
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);

    // Filter sales data by date range
    const filteredSales = rawData.salesData.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate && itemDate <= endDate;
    });

    // Filter ledger data by party
    const filteredLedger = party === "all" 
      ? rawData.ledgerData 
      : rawData.ledgerData.filter(item => 
          item.party.toLowerCase().includes(party.toLowerCase()) ||
          party === "abc" && item.party.includes("ABC") ||
          party === "xyz" && item.party.includes("XYZ") ||
          party === "pqr" && item.party.includes("PQR")
        );

    return {
      salesData: filteredSales,
      ledgerData: filteredLedger,
      gstData: rawData.gstData, // GST data doesn't change much with filters in this demo
    };
  }, [rawData, fromDate, toDate, party]);

  // Calculate metrics based on filtered data
  const metrics = useMemo(() => {
    const totalSales = filteredData.salesData.reduce((sum, item) => sum + item.sales, 0);
    const totalProfit = filteredData.salesData.reduce((sum, item) => sum + item.profit, 0);
    const totalGST = filteredData.gstData.reduce((sum, item) => sum + item.amount, 0);
    const totalTarget = filteredData.salesData.reduce((sum, item) => sum + item.target, 0);
    
    // Calculate percentage changes (simplified)
    const salesChange = filteredData.salesData.length > 1 
      ? ((filteredData.salesData[filteredData.salesData.length - 1]?.sales || 0) / 
         (filteredData.salesData[0]?.sales || 1) - 1) * 100 
      : 0;

    const profitMargin = totalSales > 0 ? (totalProfit / totalSales) * 100 : 0;

    return [
      { 
        title: "Total Sales", 
        value: `₹${totalSales.toLocaleString()}`, 
        change: `${salesChange >= 0 ? '+' : ''}${salesChange.toFixed(1)}% from last period`, 
        icon: TrendingUp, 
        color: salesChange >= 0 ? "text-emerald-600" : "text-red-600",
        rawValue: totalSales
      },
      { 
        title: "Total Purchases", 
        value: `₹${(totalSales * 0.7).toLocaleString()}`, 
        change: "70% of sales", 
        icon: TrendingDown, 
        color: "text-blue-600",
        rawValue: totalSales * 0.7
      },
      { 
        title: "Net Profit", 
        value: `₹${totalProfit.toLocaleString()}`, 
        change: `${profitMargin.toFixed(1)}% profit margin`, 
        icon: DollarSign, 
        color: "text-green-600",
        rawValue: totalProfit
      },
      { 
        title: "GST Collected", 
        value: `₹${totalGST.toLocaleString()}`, 
        change: "This period", 
        icon: ShieldCheck, 
        color: "text-indigo-600",
        rawValue: totalGST
      },
    ] as MetricData[];
  }, [filteredData]);

  return {
    salesData: filteredData.salesData,
    ledgerData: filteredData.ledgerData,
    gstData: filteredData.gstData,
    metrics,
  };
}

export default function SimpleReportsPage() {
  const [isVisible, setIsVisible] = useState(false)

  // Filters
  const [reportType, setReportType] = useState<string>("sales")
  const [fromDate, setFromDate] = useState<string>("2024-11-01")
  const [toDate, setToDate] = useState<string>("2024-11-30")
  const [party, setParty] = useState<string>("all")

  // Get reactive filtered data
  const { salesData, ledgerData, gstData, metrics } = useReportsData(reportType, fromDate, toDate, party)

  // Dynamic recent reports
  const [recentReports, setRecentReports] = useState<RecentReport[]>([
    { id: "r1", title: "Sales Report - November 2024", date: "2024-12-01", formats: ["PDF", "Excel"], size: "2.5 MB" },
    { id: "r2", title: "GSTR-3B - October 2024", date: "2024-11-20", formats: ["Excel"], size: "1.8 MB" },
    { id: "r3", title: "P&L Statement - Q3 2024", date: "2024-11-15", formats: ["PDF"], size: "3.2 MB" },
    { id: "r4", title: "Customer Ledger - November 2024", date: "2024-11-10", formats: ["Excel"], size: "2.1 MB" },
  ])

  // Interactive chart states
  const [barHover, setBarHover] = useState<number | null>(null)
  const [pieTooltip, setPieTooltip] = useState<{ show: boolean; x: number; y: number; text: string }>({
    show: false, x: 0, y: 0, text: ""
  })

  useEffect(() => setIsVisible(true), [])

  // Loading state for data updates
  const [isDataLoading, setIsDataLoading] = useState(false);

  // Update visualizations when filters change with loading state
  useEffect(() => {
    setIsDataLoading(true);
    
    // Simulate data loading delay (in real app, this would be API call)
    const timer = setTimeout(() => {
      setIsDataLoading(false);
    }, 300);

    console.log('Filters updated:', { reportType, fromDate, toDate, party });
    console.log('Data updated:', { 
      salesCount: salesData.length, 
      ledgerCount: ledgerData.length,
      metricsCount: metrics.length 
    });

    return () => clearTimeout(timer);
  }, [reportType, fromDate, toDate, party, salesData.length, ledgerData.length, metrics.length])

  // Validate date range
  const dateRangeValid = useMemo(() => {
    return new Date(fromDate) <= new Date(toDate);
  }, [fromDate, toDate])

  // Actions
  const handleExport = (name: string, kind: "CSV" | "PDF" | "XLSX" = "CSV") => {
    const content = `Report: ${name}\nFrom: ${fromDate}\nTo: ${toDate}\nParty: ${party}`
    const mime =
      kind === "PDF" ? "application/pdf" : kind === "XLSX" ? "application/vnd.ms-excel" : "text/csv"
    const ext = kind === "PDF" ? "pdf" : kind === "XLSX" ? "xlsx" : "csv"
    const blob = new Blob([content], { type: mime })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${name.replace(/\s+/g, "-").toLowerCase()}.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const emailReport = () => {
    alert("Report emailed to your registered address.")
  }

  const printPage = () => window.print()

  const handleGenerate = useCallback(() => {
    const map: Record<string, string> = {
      sales: "Sales Report",
      purchases: "Purchase / ITC Report",
      gstr1: "GSTR-1 Report",
      gstr2a: "GSTR-2A Report",
      gstr3b: "GSTR-3B Report",
      gstr9: "GSTR-9 Report",
      pnl: "Profit & Loss",
      bs: "Balance Sheet",
      ledger: "Customer/Vendor Ledger",
      expenses: "Expense Summary",
      loans: "Loan Account Statement",
    }
    
    const fromDateObj = new Date(fromDate);
    const toDateObj = new Date(toDate);
    const dateRange = fromDateObj.toLocaleString("en-IN", { month: "long", year: "numeric" }) + 
      (fromDateObj.getMonth() !== toDateObj.getMonth() ? ` - ${toDateObj.toLocaleString("en-IN", { month: "long", year: "numeric" })}` : "");
    
    const title = `${map[reportType]} - ${dateRange}${party !== "all" ? ` (${party})` : ""}`;
    const id = `r${Date.now()}`;
    const estimatedSize = salesData.length * 0.3 + ledgerData.length * 0.2; // Dynamic size based on data
    
    setRecentReports(prev => [{ 
      id, 
      title, 
      date: new Date().toISOString().slice(0, 10), 
      formats: ["PDF", "Excel"], 
      size: `~${estimatedSize.toFixed(1)} MB` 
    }, ...prev.slice(0, 9)]); // Keep only latest 10 reports
  }, [reportType, fromDate, toDate, party, salesData.length, ledgerData.length])

  // Calculate pie chart data with proper percentages
  const pieData = useMemo(() => {
    const total = gstData.reduce((sum, item) => sum + item.amount, 0);
    return gstData.map(item => ({
      label: item.label,
      value: total > 0 ? Math.round((item.amount / total) * 100) : 0,
      color: item.color,
      amount: item.amount
    }));
  }, [gstData]);
  
  const totalPie = pieData.reduce((s, d) => s + d.value, 0);
  // Prepare optimized chart data
  const chartData = useMemo(() => 
    months.map((month, i) => ({
      month,
      sales: sales[i],
      profit: profit[i],
      target: target[i]
    })), [months, sales, profit, target]
  )

  const [barHover, setBarHover] = useState<number | null>(null)

  type Slice = { label: string; value: number; color: string }
  const pieData: Slice[] = [
    { label: "IGST", value: 38, color: "#3b82f6" },   // blue
    { label: "SGST", value: 38, color: "#22c55e" },   // emerald
    { label: "CGST", value: 21, color: "#f59e0b" },   // amber
    { label: "CESS", value: 4,  color: "#06b6d4" },   // cyan
  ]
  const totalPie = pieData.reduce((s, d) => s + d.value, 0)
  const [pieTooltip, setPieTooltip] = useState<{ show: boolean; x: number; y: number; text: string }>(
    { show: false, x: 0, y: 0, text: "" }
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Animated background (subtle) */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" />
        <div className="absolute top-24 left-10 w-16 h-16 bg-blue-500/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
        <div className="absolute top-48 right-24 w-12 h-12 bg-purple-500/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
      </div>

      <div className={`relative mx-auto max-w-7xl p-6 space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative px-8 py-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  Reports & Analytics
                </h1>
                <p className="text-blue-100">Generate comprehensive business reports</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" onClick={emailReport}>
                  <Mail className="w-4 h-4 mr-2" /> Email Report
                </Button>
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" onClick={printPage}>
                  <Printer className="w-4 h-4 mr-2" /> Print
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Metric cards with loading states */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <Card key={m.title} className="bg-white/90 border-0 shadow-lg rounded-2xl relative overflow-hidden">
              {isDataLoading && (
                <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{m.title}</p>
                    <p className={`text-2xl font-bold transition-colors ${m.color}`}>{m.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{m.change}</p>
                  </div>
                  <m.icon className={`w-5 h-5 ${m.color} opacity-80 transition-all`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filter Status Indicator */}
        {(fromDate !== "2024-11-01" || toDate !== "2024-11-30" || party !== "all" || reportType !== "sales") && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-700 font-medium">Active Filters:</span>
                <div className="flex gap-2">
                  {reportType !== "sales" && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      Type: {reportType}
                    </span>
                  )}
                  {(fromDate !== "2024-11-01" || toDate !== "2024-11-30") && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      Period: {new Date(fromDate).toLocaleDateString()} - {new Date(toDate).toLocaleDateString()}
                    </span>
                  )}
                  {party !== "all" && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      Party: {party}
                    </span>
                  )}
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => {
                  setReportType("sales");
                  setFromDate("2024-11-01");
                  setToDate("2024-11-30");
                  setParty("all");
                }}
                className="text-blue-600 hover:bg-blue-50"
              >
                Clear All
              </Button>
            </div>
            <div className="mt-2 text-xs text-blue-600">
              Showing {salesData.length} periods, {ledgerData.length} parties
            </div>
          </div>
        )}

        {/* Generate Report */}
        <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl text-gray-900">Generate Report</CardTitle>
              <div className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <p className="text-xs text-gray-500 mb-1">Report Type</p>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Select report" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales">Sales Report</SelectItem>
                  <SelectItem value="purchases">Purchase / ITC Report</SelectItem>
                  <SelectItem value="gstr1">GSTR-1 Report</SelectItem>
                  <SelectItem value="gstr2a">GSTR-2A Report</SelectItem>
                  <SelectItem value="gstr3b">GSTR-3B Report</SelectItem>
                  <SelectItem value="gstr9">GSTR-9 Report</SelectItem>
                  <SelectItem value="pnl">Profit & Loss</SelectItem>
                  <SelectItem value="bs">Balance Sheet</SelectItem>
                  <SelectItem value="ledger">Customer/Vendor Ledger</SelectItem>
                  <SelectItem value="expenses">Expense Summary</SelectItem>
                  <SelectItem value="loans">Loan Account Statement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs text-gray-500 mb-1">From Date</p>
              <Input 
                className={`h-11 rounded-xl transition-colors ${
                  !dateRangeValid ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                }`} 
                type="date" 
                value={fromDate} 
                onChange={e => setFromDate(e.target.value)} 
              />
            </div>
            <div className="md:col-span-2">
              <p className="text-xs text-gray-500 mb-1">To Date</p>
              <Input 
                className={`h-11 rounded-xl transition-colors ${
                  !dateRangeValid ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                }`} 
                type="date" 
                value={toDate} 
                onChange={e => setToDate(e.target.value)} 
              />
              {!dateRangeValid && (
                <p className="text-xs text-red-600 mt-1">To date must be after from date</p>
              )}
            </div>
            <div className="md:col-span-3">
              <p className="text-xs text-gray-500 mb-1">Party (Optional)</p>
              <Select value={party} onValueChange={setParty}>
                <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="All Parties" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Parties</SelectItem>
                  <SelectItem value="abc">ABC Enterprises</SelectItem>
                  <SelectItem value="xyz">XYZ Corporation</SelectItem>
                  <SelectItem value="pqr">PQR Industries</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 flex items-end">
              <Button 
                className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all" 
                onClick={handleGenerate}
                disabled={!dateRangeValid || isDataLoading}
              >
                {isDataLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-4 h-4 mr-2" /> Generate
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Charts Row - Optimized with lazy loading */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales & Profit Trend - Optimized */}
          <Suspense fallback={
            <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-5 h-5" />
                  <Skeleton className="h-6 w-40" />
                </div>
                <Skeleton className="h-4 w-48 mt-1" />
              </CardHeader>
              <CardContent>
                <Skeleton className="w-full h-56" />
              </CardContent>
            </Card>
          }>
            <OptimizedBarChart 
              data={chartData}
              className="transition-all duration-300 hover:shadow-xl"
            />
          </Suspense>

                <div className={`ml-10 h-56 grid items-end gap-6 ${salesData.length === 0 ? 'grid-cols-1' : `grid-cols-${Math.min(salesData.length, 5)}`}`}>
                  {salesData.length === 0 ? (
                    <div className="flex items-center justify-center h-40 text-gray-500 text-sm">
                      No data available for selected filters
                    </div>
                  ) : (
                    salesData.map((item, i) => {
                      const maxSales = Math.max(...salesData.map(d => d.sales));
                      const maxProfit = Math.max(...salesData.map(d => d.profit));
                      const maxTarget = Math.max(...salesData.map(d => d.target));
                      
                      const salesPct = Math.min(1, item.sales / maxSales);
                      const profitPct = Math.min(1, item.profit / maxProfit);
                      const targetPct = Math.min(1, item.target / maxTarget);
                      
                      return (
                        <div
                          key={`${item.month}-${i}`}
                          className="relative space-y-1"
                          onMouseEnter={() => setBarHover(i)}
                          onMouseLeave={() => setBarHover(null)}
                        >
                          <div className="h-40 w-full bg-gray-100 rounded-md flex items-end p-1 gap-1">
                            {/* sales bar */}
                            <div 
                              className="w-1/3 bg-blue-500 rounded transition-all duration-300" 
                              style={{ height: `${salesPct * 100}%` }} 
                            />
                            {/* profit bar */}
                            <div 
                              className="w-1/3 bg-emerald-500 rounded transition-all duration-300" 
                              style={{ height: `${profitPct * 100}%` }} 
                            />
                            {/* target bar */}
                            <div 
                              className="w-1/3 bg-gray-400/70 rounded transition-all duration-300" 
                              style={{ height: `${targetPct * 100}%` }} 
                            />
                          </div>
                          <p className="text-xs text-center text-gray-600">{item.month}</p>

                          {/* Enhanced Tooltip */}
                          {barHover === i && (
                            <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full bg-white border border-gray-200 shadow-lg rounded-md px-3 py-2 text-xs z-10">
                              <div className="font-semibold text-gray-900">{item.month}</div>
                              <div className="text-blue-600">Sales: ₹{item.sales.toLocaleString()}</div>
                              <div className="text-emerald-600">Profit: ₹{item.profit.toLocaleString()}</div>
                              <div className="text-gray-600">Target: ₹{item.target.toLocaleString()}</div>
                              <div className="text-xs text-gray-500 mt-1">
                                {((item.profit / item.sales) * 100).toFixed(1)}% margin
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* GST Collection Breakdown (interactive pie) */}
          <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <ChartPie className="w-5 h-5 text-indigo-600" /> GST Collection Breakdown
              </CardTitle>
              <p className="text-xs text-gray-500">Tax collection by type</p>
            </CardHeader>
            <CardContent>
              <div className="relative flex items-center justify-center h-56">
                <svg
                  width="260"
                  height="220"
                  viewBox="0 0 260 220"
                  onMouseLeave={() => setPieTooltip({ show: false, x: 0, y: 0, text: "" })}
                  className="overflow-visible"
                >
                  {/* Draw slices */}
                  {(() => {
                    let startAngle = -Math.PI / 2 // start at top
                    const cx = 130, cy = 110, r = 70
                    return pieData.map((d, idx) => {
                      const angle = (d.value / totalPie) * Math.PI * 2
                      const endAngle = startAngle + angle
                      const largeArc = angle > Math.PI ? 1 : 0
                      const x1 = cx + r * Math.cos(startAngle)
                      const y1 = cy + r * Math.sin(startAngle)
                      const x2 = cx + r * Math.cos(endAngle)
                      const y2 = cy + r * Math.sin(endAngle)

                      const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`
                      const mid = startAngle + angle / 2
                      const lx = cx + (r + 16) * Math.cos(mid)
                      const ly = cy + (r + 16) * Math.sin(mid)

                      const thisStart = startAngle
                      startAngle = endAngle

                      return (
                        <g key={idx}>
                          <path
                            d={path}
                            fill={d.color}
                            className="cursor-pointer transition-opacity hover:opacity-80"
                            onMouseMove={(e) => {
                              const { offsetX, offsetY } = e.nativeEvent as any
                              setPieTooltip({ 
                                show: true, 
                                x: offsetX + 12, 
                                y: offsetY - 12, 
                                text: `${d.label}: ${d.value}% (₹${d.amount?.toLocaleString() || 0})` 
                              })
                            }}
                          />
                          {/* percentage labels around the pie, matching screenshot */}
                          <text x={lx} y={ly} fontSize="11" textAnchor="middle" alignmentBaseline="middle" fill={d.color}>
                            {idx} {d.value}%
                          </text>
                        </g>
                      )
                    })
                  })()}
                  {/* inner circle to create donut look (optional) */}
                  <circle cx="130" cy="110" r="35" fill="white"></circle>
                </svg>

                {/* Tooltip */}
                {pieTooltip.show && (
                  <div
                    className="pointer-events-none absolute bg-white border border-gray-200 text-xs rounded-md shadow px-2 py-1"
                    style={{ left: pieTooltip.x, top: pieTooltip.y }}
                  >
                    {pieTooltip.text}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          {/* GST Collection Breakdown - Optimized */}
          <Suspense fallback={
            <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-5 h-5" />
                  <Skeleton className="h-6 w-48" />
                </div>
                <Skeleton className="h-4 w-36 mt-1" />
              </CardHeader>
              <CardContent>
                <Skeleton className="w-full h-56" />
              </CardContent>
            </Card>
          }>
            <OptimizedPieChart 
              data={pieData}
              className="transition-all duration-300 hover:shadow-xl"
            />
          </Suspense>
        </div>

        {/* Customer Ledger Summary */}
        <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg text-gray-900">Customer Ledger Summary</CardTitle>
                <p className="text-xs text-gray-500">Party-wise outstanding and transaction summary</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleExport("Customer-Ledger", "PDF")}><Download className="w-4 h-4 mr-2" /> Export PDF</Button>
                <Button variant="outline" onClick={() => handleExport("Customer-Ledger", "XLSX")}><Download className="w-4 h-4 mr-2" /> Export Excel</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Party Name</TableHead>
                    <TableHead>Opening Balance</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Payments Received</TableHead>
                    <TableHead>Closing Balance</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ledgerData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                        No data available for selected filters
                      </TableCell>
                    </TableRow>
                  ) : (
                    ledgerData.map((r) => (
                      <TableRow key={r.party} className="hover:bg-gray-50 transition-colors">
                        <TableCell className="font-medium">{r.party}</TableCell>
                        <TableCell>₹{r.opening.toLocaleString()}</TableCell>
                        <TableCell>₹{r.sales.toLocaleString()}</TableCell>
                        <TableCell>₹{r.received.toLocaleString()}</TableCell>
                        <TableCell className={r.closing > 0 ? "text-red-600 font-semibold" : "text-green-600"}>
                          ₹{r.closing.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs border ${
                            r.closing > 0 
                              ? 'bg-red-50 text-red-700 border-red-200' 
                              : 'bg-green-50 text-green-700 border-green-200'
                          }`}>
                            {r.closing > 0 ? 'Outstanding' : 'Settled'}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Report Catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Sales Report", desc: "Detailed sales analysis and trends", icon: LineChart, key: "sales" },
            { title: "Purchase / ITC Report", desc: "Purchase transactions and ITC claims", icon: BarChart3, key: "purchases" },
            { title: "GSTR-1 Report", desc: "Outward supplies summary", icon: FileText, key: "gstr1" },
            { title: "GSTR-2A Report", desc: "Inward supplies summary", icon: FileText, key: "gstr2a" },
            { title: "GSTR-3B Report", desc: "Monthly return summary", icon: FileText, key: "gstr3b" },
            { title: "GSTR-9 Report", desc: "Annual return summary", icon: FileText, key: "gstr9" },
            { title: "Profit & Loss", desc: "P&L statement for selected period", icon: DollarSign, key: "pnl" },
            { title: "Balance Sheet", desc: "Financial position statement", icon: BarChart3, key: "bs" },
            { title: "Customer/Vendor Ledger", desc: "Party-wise transaction summary", icon: File, key: "ledger" },
            { title: "Expense Summary", desc: "Category-wise expense analysis", icon: DollarSign, key: "expenses" },
            { title: "Loan Account Statement", desc: "Loan EMI and balance tracking", icon: FileText, key: "loans" },
          ].map((r) => (
            <Card key={r.title} className="bg-white/90 border-0 shadow-lg rounded-2xl">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <r.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{r.title}</h3>
                    <p className="text-sm text-gray-600">{r.desc}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <Button variant="outline" onClick={() => alert(`Preview: ${r.title}`)}>
                        <Eye className="w-4 h-4 mr-2" /> View
                      </Button>
                      <Button variant="outline" onClick={() => handleExport(r.title, "XLSX")}>
                        <Download className="w-4 h-4 mr-2" /> Export
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Reports */}
        <Card className="bg-white/90 border-0 shadow-lg rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-gray-900">Recent Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentReports.map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-md">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{r.title}</p>
                    <p className="text-xs text-gray-500">Generated on {r.date} • {r.formats.join(" + ")} • {r.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" onClick={() => alert(`Open: ${r.title}`)}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" onClick={() => handleExport(r.title, "XLSX")}>
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}