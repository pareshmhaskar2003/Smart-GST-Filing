"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, Clock, Database, Zap, AlertTriangle, CheckCircle } from "lucide-react"
import { dashboardDataService } from "@/lib/dashboard-data-service"

interface PerformanceMetrics {
  renderTime: number
  dataPoints: number
  memoryUsage: number
  cacheHitRate: number
  totalCharts: number
  loadingCharts: number
  errorCharts: number
  lastUpdate: number
}

interface ComponentMetrics {
  name: string
  renderTime: number
  dataSize: number
  status: 'loading' | 'success' | 'error'
  lastRender: number
}

// Performance monitoring context
const PerformanceContext = React.createContext<{
  metrics: PerformanceMetrics
  componentMetrics: ComponentMetrics[]
  addMetric: (name: string, metric: Omit<ComponentMetrics, 'name'>) => void
  clearMetrics: () => void
}>({
  metrics: {
    renderTime: 0,
    dataPoints: 0,
    memoryUsage: 0,
    cacheHitRate: 0,
    totalCharts: 0,
    loadingCharts: 0,
    errorCharts: 0,
    lastUpdate: 0
  },
  componentMetrics: [],
  addMetric: () => {},
  clearMetrics: () => {}
})

// Performance Provider
export function PerformanceProvider({ children }: { children: React.ReactNode }) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    renderTime: 0,
    dataPoints: 0,
    memoryUsage: 0,
    cacheHitRate: 0,
    totalCharts: 0,
    loadingCharts: 0,
    errorCharts: 0,
    lastUpdate: Date.now()
  })
  
  const [componentMetrics, setComponentMetrics] = useState<ComponentMetrics[]>([])

  const addMetric = useCallback((name: string, metric: Omit<ComponentMetrics, 'name'>) => {
    setComponentMetrics(prev => {
      const existing = prev.findIndex(m => m.name === name)
      const newMetric = { name, ...metric }
      
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = newMetric
        return updated
      } else {
        return [...prev, newMetric]
      }
    })
  }, [])

  const clearMetrics = useCallback(() => {
    setComponentMetrics([])
    setMetrics(prev => ({ ...prev, lastUpdate: Date.now() }))
  }, [])

  // Update aggregated metrics
  useEffect(() => {
    const updateMetrics = () => {
      const cacheStats = dashboardDataService.getCacheStats()
      const loading = componentMetrics.filter(m => m.status === 'loading').length
      const errors = componentMetrics.filter(m => m.status === 'error').length
      const totalRenderTime = componentMetrics.reduce((sum, m) => sum + m.renderTime, 0)
      const totalDataPoints = componentMetrics.reduce((sum, m) => sum + m.dataSize, 0)
      
      setMetrics({
        renderTime: totalRenderTime,
        dataPoints: totalDataPoints,
        memoryUsage: (performance as any).memory?.usedJSHeapSize || 0,
        cacheHitRate: cacheStats.hitRate,
        totalCharts: componentMetrics.length,
        loadingCharts: loading,
        errorCharts: errors,
        lastUpdate: Date.now()
      })
    }

    const interval = setInterval(updateMetrics, 1000)
    updateMetrics() // Initial update

    return () => clearInterval(interval)
  }, [componentMetrics])

  return (
    <PerformanceContext.Provider value={{ metrics, componentMetrics, addMetric, clearMetrics }}>
      {children}
    </PerformanceContext.Provider>
  )
}

// Hook to use performance context
export function usePerformanceMonitor() {
  const context = React.useContext(PerformanceContext)
  if (!context) {
    throw new Error('usePerformanceMonitor must be used within PerformanceProvider')
  }
  return context
}

// Hook for component performance tracking
export function useComponentPerformance(componentName: string) {
  const { addMetric } = usePerformanceMonitor()
  
  const trackRender = useCallback((dataSize: number = 0) => {
    const startTime = performance.now()
    
    return (status: 'success' | 'error' = 'success') => {
      const endTime = performance.now()
      addMetric(componentName, {
        renderTime: endTime - startTime,
        dataSize,
        status,
        lastRender: Date.now()
      })
    }
  }, [componentName, addMetric])

  const trackLoading = useCallback(() => {
    addMetric(componentName, {
      renderTime: 0,
      dataSize: 0,
      status: 'loading',
      lastRender: Date.now()
    })
  }, [componentName, addMetric])

  return { trackRender, trackLoading }
}

// Performance Dashboard Component
export function PerformanceDashboard({ 
  isVisible = false, 
  onToggle 
}: { 
  isVisible?: boolean
  onToggle?: () => void 
}) {
  const { metrics, componentMetrics, clearMetrics } = usePerformanceMonitor()
  
  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={onToggle}
          variant="outline"
          size="sm"
          className="bg-white shadow-lg border-2 border-blue-200 hover:border-blue-400"
        >
          <Activity className="w-4 h-4 mr-2" />
          Performance
        </Button>
      </div>
    )
  }

  const getPerformanceColor = (renderTime: number) => {
    if (renderTime < 16) return "text-green-600"      // 60fps
    if (renderTime < 33) return "text-yellow-600"     // 30fps
    return "text-red-600"                              // <30fps
  }

  const getStatusBadge = (status: ComponentMetrics['status']) => {
    switch (status) {
      case 'loading':
        return <Badge variant="outline" className="text-blue-600 border-blue-200">Loading</Badge>
      case 'success':
        return <Badge variant="outline" className="text-green-600 border-green-200">Success</Badge>
      case 'error':
        return <Badge variant="outline" className="text-red-600 border-red-200">Error</Badge>
    }
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 max-h-96 bg-white shadow-2xl border rounded-lg z-50 overflow-hidden">
      <Card className="border-0 shadow-none">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Performance Monitor
            </CardTitle>
            <div className="flex gap-1">
              <Button onClick={clearMetrics} variant="ghost" size="sm">Clear</Button>
              <Button onClick={onToggle} variant="ghost" size="sm">×</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 max-h-80 overflow-y-auto">
          {/* Overall Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              <span className={getPerformanceColor(metrics.renderTime)}>
                {metrics.renderTime.toFixed(1)}ms
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-3 h-3" />
              <span>Cache: {(metrics.cacheHitRate * 100).toFixed(0)}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3" />
              <span>{metrics.totalCharts} charts</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3" />
              <span>{(metrics.memoryUsage / 1024 / 1024).toFixed(1)}MB</span>
            </div>
          </div>

          {/* Status Overview */}
          {(metrics.loadingCharts > 0 || metrics.errorCharts > 0) && (
            <div className="flex gap-2 text-xs">
              {metrics.loadingCharts > 0 && (
                <Badge variant="outline" className="text-blue-600 border-blue-200">
                  {metrics.loadingCharts} loading
                </Badge>
              )}
              {metrics.errorCharts > 0 && (
                <Badge variant="outline" className="text-red-600 border-red-200">
                  {metrics.errorCharts} errors
                </Badge>
              )}
            </div>
          )}

          {/* Component Details */}
          <div className="space-y-1">
            <div className="text-xs font-medium text-gray-600">Component Performance</div>
            {componentMetrics.length === 0 ? (
              <div className="text-xs text-gray-400 py-2">No components tracked yet</div>
            ) : (
              componentMetrics.map((metric, i) => (
                <div key={i} className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <span className="font-medium truncate max-w-24" title={metric.name}>
                      {metric.name}
                    </span>
                    {getStatusBadge(metric.status)}
                  </div>
                  <div className="flex items-center gap-2 text-right">
                    <span className={getPerformanceColor(metric.renderTime)}>
                      {metric.renderTime.toFixed(1)}ms
                    </span>
                    {metric.dataSize > 0 && (
                      <span className="text-gray-500">
                        {metric.dataSize} pts
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Performance Tips */}
          {metrics.renderTime > 100 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded p-2 text-xs">
              <div className="flex items-center gap-1 text-yellow-700 font-medium">
                <AlertTriangle className="w-3 h-3" />
                Performance Warning
              </div>
              <div className="text-yellow-600 mt-1">
                Slow rendering detected. Consider reducing data size or enabling virtualization.
              </div>
            </div>
          )}

          {metrics.cacheHitRate > 0.8 && metrics.renderTime < 50 && (
            <div className="bg-green-50 border border-green-200 rounded p-2 text-xs">
              <div className="flex items-center gap-1 text-green-700 font-medium">
                <CheckCircle className="w-3 h-3" />
                Good Performance
              </div>
              <div className="text-green-600 mt-1">
                Charts are loading efficiently with good cache utilization.
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// Performance-aware wrapper component
export function PerformanceWrapper({ 
  children, 
  name,
  trackDataSize = 0 
}: { 
  children: React.ReactNode
  name: string
  trackDataSize?: number
}) {
  const { trackRender, trackLoading } = useComponentPerformance(name)
  
  useEffect(() => {
    trackLoading()
    const endTracking = trackRender(trackDataSize)
    
    return () => {
      endTracking('success')
    }
  }, [trackRender, trackLoading, trackDataSize])

  return <>{children}</>
}