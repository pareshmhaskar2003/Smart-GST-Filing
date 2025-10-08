"use client"

import React, { Suspense, memo, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { LineChart, ChartPie } from "lucide-react"
import { 
  useProgressiveDataLoading, 
  useIntersectionObserver,
  useChartPerformance
} from "@/hooks/use-chart-performance"

// Optimized Bar Chart Component
interface OptimizedBarChartProps {
  data: Array<{ month: string; sales: number; profit: number; target: number }>
  className?: string
}

const OptimizedBarChart = memo(({ data, className }: OptimizedBarChartProps) => {
  const { isVisible, elementRef } = useIntersectionObserver(0.1, "20px")
  const { loadedData, isLoading, startLoading } = useProgressiveDataLoading(data, 2, 200)
  const { metrics, startMeasure } = useChartPerformance("SalesBarChart")
  const [barHover, setBarHover] = React.useState<number | null>(null)

  React.useEffect(() => {
    if (isVisible && loadedData.length === 0) {
      const endMeasure = startMeasure()
      startLoading()
      // Measure after loading starts
      requestAnimationFrame(() => endMeasure(data.length))
    }
  }, [isVisible, loadedData.length, startLoading, startMeasure, data.length])

  const chartData = useMemo(() => {
    const sales = loadedData.map(d => d.sales)
    const profit = loadedData.map(d => d.profit)
    const target = loadedData.map(d => d.target)
    
    const maxSales = Math.max(...sales, 1)
    const maxProfit = Math.max(...profit, 1)
    const maxTarget = Math.max(...target, 1)

    return loadedData.map((item, i) => ({
      ...item,
      salesPct: Math.min(1, item.sales / maxSales),
      profitPct: Math.min(1, item.profit / maxProfit),
      targetPct: Math.min(1, item.target / maxTarget)
    }))
  }, [loadedData])

  const ChartSkeleton = () => (
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-10">
        <Skeleton className="h-3 w-8 mb-2" />
        <Skeleton className="h-3 w-8 mb-2" />
        <Skeleton className="h-3 w-8 mb-2" />
      </div>
      <div className="ml-10 h-56 grid grid-cols-5 items-end gap-6">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="space-y-1">
            <div className="h-40 w-full bg-gray-100 rounded-md flex items-end p-1 gap-1">
              <Skeleton className="w-1/3 rounded" style={{ height: `${Math.random() * 80 + 20}%` }} />
              <Skeleton className="w-1/3 rounded" style={{ height: `${Math.random() * 80 + 20}%` }} />
              <Skeleton className="w-1/3 rounded" style={{ height: `${Math.random() * 80 + 20}%` }} />
            </div>
            <Skeleton className="h-3 w-8 mx-auto" />
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <Card className={`bg-white/90 border-0 shadow-lg rounded-2xl ${className || ""}`} ref={elementRef}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
          <LineChart className="w-5 h-5 text-blue-600" /> Sales & Profit Trend
        </CardTitle>
        <p className="text-xs text-gray-500">Monthly sales and profit analysis</p>
      </CardHeader>
      <CardContent>
        {!isVisible || isLoading ? (
          <ChartSkeleton />
        ) : (
          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 w-10 text-[10px] text-gray-400 flex flex-col justify-between py-2">
              <span>150K</span>
              <span>100K</span>
              <span>50K</span>
              <span>0</span>
            </div>

            <div className="ml-10 h-56 grid grid-cols-5 items-end gap-6">
              {chartData.map((item, i) => (
                <div
                  key={item.month}
                  className="relative space-y-1 transition-transform duration-200 hover:scale-105"
                  onMouseEnter={() => setBarHover(i)}
                  onMouseLeave={() => setBarHover(null)}
                >
                  <div className="h-40 w-full bg-gray-100 rounded-md flex items-end p-1 gap-1">
                    {/* Sales bar with animation */}
                    <div 
                      className="w-1/3 bg-blue-500 rounded transition-all duration-500 ease-out" 
                      style={{ 
                        height: `${item.salesPct * 100}%`,
                        animationDelay: `${i * 100}ms`
                      }} 
                    />
                    {/* Profit bar with animation */}
                    <div 
                      className="w-1/3 bg-emerald-500 rounded transition-all duration-500 ease-out" 
                      style={{ 
                        height: `${item.profitPct * 100}%`,
                        animationDelay: `${i * 100 + 50}ms`
                      }} 
                    />
                    {/* Target bar with animation */}
                    <div 
                      className="w-1/3 bg-gray-400/70 rounded transition-all duration-500 ease-out" 
                      style={{ 
                        height: `${item.targetPct * 100}%`,
                        animationDelay: `${i * 100 + 100}ms`
                      }} 
                    />
                  </div>
                  <p className="text-xs text-center text-gray-600">{item.month}</p>

                  {/* Interactive tooltip */}
                  {barHover === i && (
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full bg-white border border-gray-200 shadow-lg rounded-md px-3 py-2 text-xs z-10 animate-in fade-in slide-in-from-bottom-2 duration-200">
                      <div className="font-semibold text-gray-900">{item.month}</div>
                      <div className="text-emerald-600">Profit: ₹{item.profit.toLocaleString()}</div>
                      <div className="text-blue-600">Sales: ₹{item.sales.toLocaleString()}</div>
                      <div className="text-gray-600">Target: ₹{item.target.toLocaleString()}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg">
                <div className="text-sm text-gray-500">Loading chart data...</div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
})

OptimizedBarChart.displayName = "OptimizedBarChart"

// Optimized Pie Chart Component
interface OptimizedPieChartProps {
  data: Array<{ label: string; value: number; color: string }>
  className?: string
}

const OptimizedPieChart = memo(({ data, className }: OptimizedPieChartProps) => {
  const { isVisible, elementRef } = useIntersectionObserver(0.1, "20px")
  const { loadedData, isLoading, startLoading } = useProgressiveDataLoading(data, 1, 300)
  const { metrics, startMeasure } = useChartPerformance("GSTBreakdownPie")
  const [pieTooltip, setPieTooltip] = React.useState<{ show: boolean; x: number; y: number; text: string }>({
    show: false, x: 0, y: 0, text: ""
  })

  React.useEffect(() => {
    if (isVisible && loadedData.length === 0) {
      const endMeasure = startMeasure()
      startLoading()
      requestAnimationFrame(() => endMeasure(data.length))
    }
  }, [isVisible, loadedData.length, startLoading, startMeasure, data.length])

  const pieData = useMemo(() => {
    const total = loadedData.reduce((sum, item) => sum + item.value, 0)
    let currentAngle = -Math.PI / 2 // Start at top
    
    return loadedData.map(item => {
      const percentage = item.value / total
      const angle = percentage * 2 * Math.PI
      const startAngle = currentAngle
      const endAngle = currentAngle + angle
      currentAngle = endAngle
      
      // Calculate arc path
      const radius = 80
      const x1 = 130 + radius * Math.cos(startAngle)
      const y1 = 110 + radius * Math.sin(startAngle)
      const x2 = 130 + radius * Math.cos(endAngle)
      const y2 = 110 + radius * Math.sin(endAngle)
      const largeArcFlag = angle > Math.PI ? 1 : 0
      
      const pathData = [
        `M 130 110`, // Move to center
        `L ${x1} ${y1}`, // Line to start
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`, // Arc
        `Z` // Close path
      ].join(' ')
      
      return {
        ...item,
        percentage,
        pathData,
        midAngle: (startAngle + endAngle) / 2
      }
    })
  }, [loadedData])

  const handleMouseMove = (e: React.MouseEvent, slice: any) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPieTooltip({
      show: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      text: `${slice.label}: ${slice.value}% (₹${(slice.value * 1000).toLocaleString()})`
    })
  }

  const PieChartSkeleton = () => (
    <div className="relative flex items-center justify-center h-56">
      <div className="w-48 h-48 rounded-full bg-gray-200 animate-pulse" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <Skeleton className="h-4 w-16 mb-2" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  )

  return (
    <Card className={`bg-white/90 border-0 shadow-lg rounded-2xl ${className || ""}`} ref={elementRef}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
          <ChartPie className="w-5 h-5 text-indigo-600" /> GST Collection Breakdown
        </CardTitle>
        <p className="text-xs text-gray-500">Tax collection by type</p>
      </CardHeader>
      <CardContent>
        {!isVisible || isLoading ? (
          <PieChartSkeleton />
        ) : (
          <div className="relative flex items-center justify-center h-56">
            <svg
              width="260"
              height="220"
              viewBox="0 0 260 220"
              onMouseLeave={() => setPieTooltip({ show: false, x: 0, y: 0, text: "" })}
              className="overflow-visible"
            >
              {pieData.map((slice, i) => (
                <g key={slice.label}>
                  <path
                    d={slice.pathData}
                    fill={slice.color}
                    stroke="white"
                    strokeWidth="2"
                    className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                    style={{ 
                      animation: `fadeIn 0.5s ease-out ${i * 100}ms both`
                    }}
                    onMouseMove={(e) => handleMouseMove(e, slice)}
                    onMouseLeave={() => setPieTooltip(prev => ({ ...prev, show: false }))}
                  />
                  {/* Label text */}
                  <text
                    x={130 + 100 * Math.cos(slice.midAngle)}
                    y={110 + 100 * Math.sin(slice.midAngle)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs font-medium fill-white"
                    style={{ 
                      animation: `fadeIn 0.5s ease-out ${i * 100 + 200}ms both`
                    }}
                  >
                    {slice.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Interactive tooltip */}
            {pieTooltip.show && (
              <div
                className="absolute pointer-events-none bg-white border border-gray-200 shadow-lg rounded-md px-3 py-2 text-xs z-10 animate-in fade-in duration-200"
                style={{
                  left: pieTooltip.x + 10,
                  top: pieTooltip.y - 10,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                {pieTooltip.text}
              </div>
            )}

            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg">
                <div className="text-sm text-gray-500">Loading chart data...</div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
})

OptimizedPieChart.displayName = "OptimizedPieChart"

export { OptimizedBarChart, OptimizedPieChart }

// Add keyframes for animations in globals.css
export const chartAnimationStyles = `
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
`