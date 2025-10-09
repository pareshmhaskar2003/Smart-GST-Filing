"use client"

import { useState, useEffect, useCallback, useMemo, useRef } from "react"

// Hook for progressive data loading to prevent main thread blocking
export function useProgressiveDataLoading<T>(
  data: T[],
  chunkSize: number = 50,
  delayMs: number = 16 // ~60fps
) {
  const [loadedData, setLoadedData] = useState<T[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const loadNextChunk = useCallback(() => {
    if (currentIndex >= data.length) {
      setIsLoading(false)
      return
    }

    const nextChunk = data.slice(currentIndex, currentIndex + chunkSize)
    setLoadedData(prev => [...prev, ...nextChunk])
    setCurrentIndex(prev => prev + chunkSize)

    if (currentIndex + chunkSize < data.length) {
      timeoutRef.current = setTimeout(loadNextChunk, delayMs)
    } else {
      setIsLoading(false)
    }
  }, [data, currentIndex, chunkSize, delayMs])

  const startLoading = useCallback(() => {
    if (isLoading || loadedData.length > 0) return
    
    setIsLoading(true)
    setCurrentIndex(0)
    setLoadedData([])
    
    // Start loading first chunk immediately
    const firstChunk = data.slice(0, chunkSize)
    setLoadedData(firstChunk)
    setCurrentIndex(chunkSize)
    
    if (data.length > chunkSize) {
      timeoutRef.current = setTimeout(loadNextChunk, delayMs)
    } else {
      setIsLoading(false)
    }
  }, [data, chunkSize, delayMs, loadNextChunk, isLoading, loadedData.length])

  const resetLoading = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setLoadedData([])
    setCurrentIndex(0)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return {
    loadedData,
    isLoading,
    progress: Math.min((currentIndex / data.length) * 100, 100),
    startLoading,
    resetLoading
  }
}

// Hook for intersection observer-based lazy loading
export function useIntersectionObserver(
  threshold: number = 0.1,
  rootMargin: string = "50px"
) {
  const [isVisible, setIsVisible] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element || hasTriggered) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setHasTriggered(true)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    
    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, hasTriggered])

  return { isVisible, elementRef, hasTriggered }
}

// Hook for managing chart data with caching and background updates
export function useChartData<T>(
  dataFetcher: () => Promise<T[]> | T[],
  cacheKey: string,
  refreshInterval?: number
) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [lastFetch, setLastFetch] = useState<number>(0)
  const cacheRef = useRef<Map<string, { data: T[], timestamp: number }>>(new Map())

  const fetchData = useCallback(async (forceRefresh = false) => {
    try {
      setError(null)
      
      // Check cache first
      const cached = cacheRef.current.get(cacheKey)
      const now = Date.now()
      const cacheValid = cached && (now - cached.timestamp) < (refreshInterval || 300000) // 5min default
      
      if (!forceRefresh && cacheValid) {
        setData(cached.data)
        setLoading(false)
        return
      }

      setLoading(true)
      const result = await Promise.resolve(dataFetcher())
      
      // Update cache
      cacheRef.current.set(cacheKey, {
        data: result,
        timestamp: now
      })
      
      setData(result)
      setLastFetch(now)
    } catch (err) {
      setError(err as Error)
      console.error(`Error fetching chart data for ${cacheKey}:`, err)
    } finally {
      setLoading(false)
    }
  }, [dataFetcher, cacheKey, refreshInterval])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Set up background refresh if interval is provided
  useEffect(() => {
    if (!refreshInterval) return

    const interval = setInterval(() => {
      fetchData(true)
    }, refreshInterval)

    return () => clearInterval(interval)
  }, [fetchData, refreshInterval])

  return {
    data,
    loading,
    error,
    refetch: () => fetchData(true),
    lastFetch
  }
}

// Hook for performance monitoring
export function useChartPerformance(chartName: string) {
  const [metrics, setMetrics] = useState({
    renderTime: 0,
    dataPoints: 0,
    memoryUsage: 0,
    lastRender: 0
  })

  const startMeasure = useCallback(() => {
    const startTime = performance.now()
    const startMemory = (performance as any).memory?.usedJSHeapSize || 0

    return (dataPoints: number) => {
      const endTime = performance.now()
      const endMemory = (performance as any).memory?.usedJSHeapSize || 0
      
      const newMetrics = {
        renderTime: endTime - startTime,
        dataPoints,
        memoryUsage: endMemory - startMemory,
        lastRender: Date.now()
      }

      setMetrics(newMetrics)

      // Log performance issues
      if (newMetrics.renderTime > 100) {
        console.warn(`Slow chart render detected for ${chartName}:`, newMetrics)
      }

      return newMetrics
    }
  }, [chartName])

  return { metrics, startMeasure }
}

// Hook for data virtualization (windowing)
export function useVirtualizedData<T>(
  data: T[],
  windowSize: number = 100,
  overscan: number = 10
) {
  const [scrollIndex, setScrollIndex] = useState(0)

  const virtualizedData = useMemo(() => {
    const start = Math.max(0, scrollIndex - overscan)
    const end = Math.min(data.length, scrollIndex + windowSize + overscan)
    
    return {
      items: data.slice(start, end),
      startIndex: start,
      endIndex: end,
      totalCount: data.length
    }
  }, [data, scrollIndex, windowSize, overscan])

  const scrollToIndex = useCallback((index: number) => {
    setScrollIndex(Math.max(0, Math.min(index, data.length - windowSize)))
  }, [data.length, windowSize])

  return {
    ...virtualizedData,
    scrollToIndex,
    canScrollForward: virtualizedData.endIndex < data.length,
    canScrollBackward: virtualizedData.startIndex > 0
  }
}

// Hook for debouncing data updates
export function useDebouncedData<T>(
  data: T[],
  delay: number = 300
) {
  const [debouncedData, setDebouncedData] = useState<T[]>(data)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      setDebouncedData(data)
    }, delay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [data, delay])

  return debouncedData
}

// Hook for chart resize optimization
export function useChartResize() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const resizeTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const resizeObserver = new ResizeObserver((entries) => {
      // Debounce resize updates
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current)
      }

      resizeTimeoutRef.current = setTimeout(() => {
        const entry = entries[0]
        if (entry) {
          setDimensions({
            width: entry.contentRect.width,
            height: entry.contentRect.height
          })
        }
      }, 100)
    })

    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current)
      }
    }
  }, [])

  return { dimensions, containerRef }
}