"use client"

// Data service for dashboard analytics with caching and background updates
class DashboardDataService {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>()
  private workers = new Map<string, Worker>()
  private fetchQueue = new Set<string>()

  // Cache TTL configurations (in milliseconds)
  private readonly CACHE_TTL = {
    metrics: 5 * 60 * 1000,     // 5 minutes
    charts: 10 * 60 * 1000,    // 10 minutes
    reports: 15 * 60 * 1000,   // 15 minutes
    heavy: 30 * 60 * 1000      // 30 minutes
  }

  constructor() {
    // Set up background cache refresh
    if (typeof window !== 'undefined') {
      setInterval(() => this.refreshExpiredCache(), 60000) // Check every minute
    }
  }

  // Get data with caching and background refresh
  async getData<T>(
    key: string, 
    fetcher: () => Promise<T>, 
    ttl: keyof typeof this.CACHE_TTL = 'charts'
  ): Promise<T> {
    const cached = this.cache.get(key)
    const now = Date.now()
    const maxAge = this.CACHE_TTL[ttl]

    // Return cached data if valid
    if (cached && (now - cached.timestamp) < cached.ttl) {
      // Background refresh if data is more than 50% of TTL old
      if ((now - cached.timestamp) > (cached.ttl * 0.5)) {
        this.backgroundRefresh(key, fetcher, maxAge)
      }
      return cached.data
    }

    // Prevent duplicate fetches
    if (this.fetchQueue.has(key)) {
      // Return cached data if available while fetching
      if (cached) return cached.data
      
      // Wait for ongoing fetch
      return this.waitForFetch(key, fetcher, maxAge)
    }

    return this.fetchAndCache(key, fetcher, maxAge)
  }

  // Background refresh without blocking UI
  private async backgroundRefresh<T>(
    key: string, 
    fetcher: () => Promise<T>, 
    ttl: number
  ) {
    if (this.fetchQueue.has(key)) return
    
    try {
      this.fetchQueue.add(key)
      const data = await fetcher()
      this.cache.set(key, { data, timestamp: Date.now(), ttl })
    } catch (error) {
      console.warn(`Background refresh failed for ${key}:`, error)
    } finally {
      this.fetchQueue.delete(key)
    }
  }

  // Fetch and cache data
  private async fetchAndCache<T>(
    key: string, 
    fetcher: () => Promise<T>, 
    ttl: number
  ): Promise<T> {
    try {
      this.fetchQueue.add(key)
      const data = await fetcher()
      this.cache.set(key, { data, timestamp: Date.now(), ttl })
      return data
    } catch (error) {
      // Return stale cache on error if available
      const cached = this.cache.get(key)
      if (cached) {
        console.warn(`Using stale cache for ${key} due to fetch error:`, error)
        return cached.data
      }
      throw error
    } finally {
      this.fetchQueue.delete(key)
    }
  }

  // Wait for ongoing fetch
  private async waitForFetch<T>(
    key: string, 
    fetcher: () => Promise<T>, 
    ttl: number
  ): Promise<T> {
    let attempts = 0
    const maxAttempts = 50 // 5 seconds max wait
    
    while (this.fetchQueue.has(key) && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 100))
      attempts++
    }
    
    const cached = this.cache.get(key)
    if (cached) return cached.data
    
    // Fallback to direct fetch
    return this.fetchAndCache(key, fetcher, ttl)
  }

  // Refresh expired cache entries
  private refreshExpiredCache() {
    const now = Date.now()
    
    Array.from(this.cache.entries()).forEach(([key, cached]) => {
      if ((now - cached.timestamp) > cached.ttl) {
        this.cache.delete(key)
      }
    })
  }

  // Preload critical data
  async preloadData(keys: Array<{ key: string; fetcher: () => Promise<any>; ttl?: 'metrics' | 'charts' | 'reports' | 'heavy' }>) {
    const promises = keys.map(({ key, fetcher, ttl = 'charts' }) => 
      this.getData(key, fetcher, ttl as keyof typeof this.CACHE_TTL).catch(err => {
        console.warn(`Preload failed for ${key}:`, err)
        return null
      })
    )
    
    await Promise.allSettled(promises)
  }

  // Clear cache
  clearCache(pattern?: string) {
    if (pattern) {
      Array.from(this.cache.keys()).forEach(key => {
        if (key.includes(pattern)) {
          this.cache.delete(key)
        }
      })
    } else {
      this.cache.clear()
    }
  }

  // Get cache statistics
  getCacheStats() {
    const now = Date.now()
    let fresh = 0
    let stale = 0
    let total = 0
    
    Array.from(this.cache.entries()).forEach(([key, cached]) => {
      total++
      if ((now - cached.timestamp) < cached.ttl) {
        fresh++
      } else {
        stale++
      }
    })
    
    return { total, fresh, stale, hitRate: total > 0 ? fresh / total : 0 }
  }
}

// Mock data generators for development
export const generateMockData = {
  // Generate large dataset for performance testing
  largeChartData: (count: number = 1000) => {
    return Array.from({ length: count }, (_, i) => ({
      month: `Month ${i + 1}`,
      sales: Math.random() * 1000000 + 100000,
      profit: Math.random() * 200000 + 50000,
      target: Math.random() * 1200000 + 200000,
      timestamp: Date.now() - (count - i) * 86400000 // Daily intervals
    }))
  },

  // Generate user analytics data
  userAnalytics: () => ({
    totalUsers: Math.floor(Math.random() * 10000) + 50000,
    activeUsers: Math.floor(Math.random() * 8000) + 40000,
    newSignups: Math.floor(Math.random() * 500) + 200,
    churnRate: Math.random() * 5 + 1,
    growthRate: Math.random() * 20 + 5
  }),

  // Generate filing trends
  filingTrends: (months: number = 12) => {
    return Array.from({ length: months }, (_, i) => ({
      month: new Date(Date.now() - (months - i - 1) * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short' }),
      gstr1: Math.floor(Math.random() * 200) + 400,
      gstr3b: Math.floor(Math.random() * 150) + 500,
      gstr9: Math.floor(Math.random() * 50) + 100,
      total: 0
    })).map(item => ({ ...item, total: item.gstr1 + item.gstr3b + item.gstr9 }))
  },

  // Generate revenue data
  revenueData: (months: number = 12) => {
    return Array.from({ length: months }, (_, i) => ({
      month: new Date(Date.now() - (months - i - 1) * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short' }),
      revenue: Math.floor(Math.random() * 100000) + 200000,
      subscriptions: Math.floor(Math.random() * 500) + 1000,
      arpu: 0 // Will be calculated
    })).map(item => ({ ...item, arpu: Math.round(item.revenue / item.subscriptions) }))
  }
}

// Simulated API calls with realistic delays
export const mockAPIService = {
  // Simulate slow dashboard metrics fetch
  async getDashboardMetrics(): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500)) // 500-1500ms delay
    return generateMockData.userAnalytics()
  },

  // Simulate chart data fetch with potential failures
  async getChartData(chartType: string, count?: number): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 1000)) // 1-3s delay
    
    // Simulate 5% failure rate
    if (Math.random() < 0.05) {
      throw new Error(`Failed to fetch ${chartType} data`)
    }

    switch (chartType) {
      case 'sales':
        return generateMockData.largeChartData(count)
      case 'filing':
        return generateMockData.filingTrends()
      case 'revenue':
        return generateMockData.revenueData()
      default:
        return []
    }
  },

  // Simulate heavy report generation
  async generateReport(reportType: string): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, Math.random() * 3000 + 2000)) // 2-5s delay
    return { reportType, url: `/reports/${reportType}-${Date.now()}.pdf`, size: '2.5MB' }
  }
}

// Create singleton instance
export const dashboardDataService = new DashboardDataService()

// React hook for using the data service
export function useDashboardData<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: {
    ttl?: keyof typeof dashboardDataService['CACHE_TTL']
    enabled?: boolean
    onError?: (error: Error) => void
  } = {}
) {
  const [data, setData] = React.useState<T | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<Error | null>(null)

  React.useEffect(() => {
    if (!options.enabled && options.enabled !== undefined) {
      return
    }

    let cancelled = false

    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        const result = await dashboardDataService.getData(key, fetcher, options.ttl)
        
        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        const error = err as Error
        if (!cancelled) {
          setError(error)
          options.onError?.(error)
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
  }, [key, options.enabled, options.ttl])

  const refetch = React.useCallback(async () => {
    dashboardDataService.clearCache(key)
    setLoading(true)
    try {
      const result = await dashboardDataService.getData(key, fetcher, options.ttl)
      setData(result)
      setError(null)
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
    } finally {
      setLoading(false)
    }
  }, [key, fetcher, options.ttl, options.onError])

  return { data, loading, error, refetch }
}

import * as React from "react"