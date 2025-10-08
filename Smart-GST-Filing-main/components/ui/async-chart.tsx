"use client"

import * as React from "react"
import { Suspense, lazy, useMemo, useCallback, memo } from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { ErrorBoundary } from "react-error-boundary"

// Lazy load chart components to prevent blocking main thread
const ResponsiveContainer = lazy(() => 
  import("recharts").then(module => ({ default: module.ResponsiveContainer }))
)
const AreaChart = lazy(() => 
  import("recharts").then(module => ({ default: module.AreaChart }))
)
const LineChart = lazy(() => 
  import("recharts").then(module => ({ default: module.LineChart }))
)
const BarChart = lazy(() => 
  import("recharts").then(module => ({ default: module.BarChart }))
)
const PieChart = lazy(() => 
  import("recharts").then(module => ({ default: module.PieChart }))
)

// Chart component props
interface BaseChartProps {
  data: any[]
  height?: number
  className?: string
  children: React.ReactNode
  enableVirtualization?: boolean
  loadingMessage?: string
  errorMessage?: string
}

// Virtualized data hook for large datasets
function useVirtualizedData<T>(data: T[], itemsPerPage = 50) {
  const [currentPage, setCurrentPage] = React.useState(0)
  
  const paginatedData = useMemo(() => {
    const start = currentPage * itemsPerPage
    const end = start + itemsPerPage
    return data.slice(start, end)
  }, [data, currentPage, itemsPerPage])
  
  const totalPages = Math.ceil(data.length / itemsPerPage)
  
  return {
    data: paginatedData,
    currentPage,
    totalPages,
    setCurrentPage,
    hasMore: currentPage < totalPages - 1
  }
}

// Performance-optimized chart loading skeleton
function ChartSkeleton({ height = 300, className }: { height?: number; className?: string }) {
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <div className="space-y-3">
        <Skeleton className="h-4 w-1/3" />
        <div className="grid grid-cols-12 gap-2" style={{ height: height - 60 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="flex flex-col justify-end">
              <Skeleton 
                className="w-full" 
                style={{ height: `${Math.random() * 80 + 20}%` }} 
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  )
}

// Error fallback component
function ChartErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="w-full h-[300px] flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
      <div className="text-center p-4">
        <div className="text-gray-500 mb-2">Failed to load chart</div>
        <button 
          onClick={resetErrorBoundary}
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          Try again
        </button>
      </div>
    </div>
  )
}

// Intersection Observer hook for lazy loading
function useIntersectionObserver(threshold = 0.1) {
  const [isVisible, setIsVisible] = React.useState(false)
  const [hasLoaded, setHasLoaded] = React.useState(false)
  const elementRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const element = elementRef.current
    if (!element || hasLoaded) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setHasLoaded(true) // Load only once
        }
      },
      { threshold }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, hasLoaded])

  return { isVisible: isVisible && hasLoaded, elementRef }
}

// Progressive data loading hook
function useProgressiveDataLoading<T>(
  initialData: T[], 
  chunkSize = 10,
  delayMs = 50
) {
  const [loadedData, setLoadedData] = React.useState<T[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const timeoutRef = React.useRef<NodeJS.Timeout>()

  const loadNextChunk = useCallback(() => {
    setLoadedData(current => {
      const nextIndex = current.length
      if (nextIndex >= initialData.length) {
        setIsLoading(false)
        return current
      }
      
      const nextChunk = initialData.slice(nextIndex, nextIndex + chunkSize)
      const newData = [...current, ...nextChunk]
      
      if (newData.length < initialData.length) {
        timeoutRef.current = setTimeout(loadNextChunk, delayMs)
      } else {
        setIsLoading(false)
      }
      
      return newData
    })
  }, [initialData, chunkSize, delayMs])

  const startLoading = useCallback(() => {
    if (isLoading) return
    setIsLoading(true)
    setLoadedData([])
    loadNextChunk()
  }, [isLoading, loadNextChunk])

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return { loadedData, isLoading, startLoading }
}

// Base async chart wrapper
function AsyncChartWrapper({ 
  data, 
  height = 300, 
  className, 
  children, 
  enableVirtualization = false,
  loadingMessage = "Loading chart...",
  errorMessage = "Failed to load chart"
}: BaseChartProps) {
  const { isVisible, elementRef } = useIntersectionObserver()
  const { loadedData, isLoading, startLoading } = useProgressiveDataLoading(data, 20, 100)
  
  // Use virtualization for large datasets
  const { data: displayData } = useVirtualizedData(
    enableVirtualization ? loadedData : data,
    enableVirtualization ? 100 : data.length
  )

  React.useEffect(() => {
    if (isVisible && !isLoading && loadedData.length === 0) {
      startLoading()
    }
  }, [isVisible, isLoading, loadedData.length, startLoading])

  return (
    <div ref={elementRef} className={cn("w-full", className)}>
      <ErrorBoundary
        FallbackComponent={ChartErrorFallback}
        onReset={() => window.location.reload()}
      >
        {!isVisible ? (
          <ChartSkeleton height={height} className={className} />
        ) : (
          <Suspense fallback={<ChartSkeleton height={height} className={className} />}>
            <ResponsiveContainer width="100%" height={height}>
              {React.cloneElement(children as React.ReactElement, {
                data: displayData
              })}
            </ResponsiveContainer>
            {isLoading && (
              <div className="text-center text-sm text-gray-500 mt-2">
                Loading chart data...
              </div>
            )}
          </Suspense>
        )}
      </ErrorBoundary>
    </div>
  )
}

// Specific chart components with optimizations
export const AsyncAreaChart = memo(({ data, height, className, children, ...props }: BaseChartProps & { children?: React.ReactNode }) => (
  <AsyncChartWrapper data={data} height={height} className={className} {...props}>
    <AreaChart>
      {children}
    </AreaChart>
  </AsyncChartWrapper>
))

export const AsyncLineChart = memo(({ data, height, className, children, ...props }: BaseChartProps & { children?: React.ReactNode }) => (
  <AsyncChartWrapper data={data} height={height} className={className} {...props}>
    <LineChart>
      {children}
    </LineChart>
  </AsyncChartWrapper>
))

export const AsyncBarChart = memo(({ data, height, className, children, ...props }: BaseChartProps & { children?: React.ReactNode }) => (
  <AsyncChartWrapper data={data} height={height} className={className} {...props}>
    <BarChart>
      {children}
    </BarChart>
  </AsyncChartWrapper>
))

export const AsyncPieChart = memo(({ data, height, className, children, ...props }: BaseChartProps & { children?: React.ReactNode }) => (
  <AsyncChartWrapper data={data} height={height} className={className} {...props}>
    <PieChart>
      {children}
    </PieChart>
  </AsyncChartWrapper>
))

// Performance-optimized chart container
export const PerformantChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    children: React.ReactNode
    priority?: "high" | "medium" | "low"
  }
>(({ className, children, priority = "medium", ...props }, ref) => {
  // Stagger chart loading based on priority
  const [shouldRender, setShouldRender] = React.useState(priority === "high")
  
  React.useEffect(() => {
    if (priority !== "high") {
      const delay = priority === "medium" ? 300 : 600
      const timer = setTimeout(() => setShouldRender(true), delay)
      return () => clearTimeout(timer)
    }
  }, [priority])

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      {...props}
    >
      {shouldRender ? children : <ChartSkeleton />}
    </div>
  )
})

PerformantChartContainer.displayName = "PerformantChartContainer"

// Hooks for data fetching optimization
export function useAsyncChartData<T>(
  fetchFn: () => Promise<T[]>,
  dependencies: any[] = []
) {
  const [data, setData] = React.useState<T[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<Error | null>(null)

  React.useEffect(() => {
    let cancelled = false
    
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        const result = await fetchFn()
        
        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadData()
    
    return () => {
      cancelled = true
    }
  }, dependencies)

  return { data, loading, error }
}

// Chart performance metrics (for monitoring)
export function useChartPerformance() {
  const [metrics, setMetrics] = React.useState({
    renderTime: 0,
    dataSize: 0,
    lastUpdate: Date.now()
  })

  const measurePerformance = useCallback((dataSize: number) => {
    const startTime = performance.now()
    
    return () => {
      const endTime = performance.now()
      setMetrics({
        renderTime: endTime - startTime,
        dataSize,
        lastUpdate: Date.now()
      })
    }
  }, [])

  return { metrics, measurePerformance }
}