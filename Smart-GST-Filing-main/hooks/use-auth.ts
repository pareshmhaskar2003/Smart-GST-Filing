'use client'

import { useUser, useAuth as useClerkAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function useAuth() {
  const { user, isLoaded, isSignedIn } = useUser()
  const { signIn, signUp, signOut } = useClerkAuth()
  const router = useRouter()

  const login = () => {
    signIn?.()
  }

  const logout = () => {
    signOut?.()
  }

  const signup = () => {
    signUp?.()
  }

  return {
    user,
    error: null, // Clerk handles errors differently
    isLoading: !isLoaded,
    login,
    logout,
    signup,
    isAuthenticated: isSignedIn
  }
}

export function useRequireAuth(redirectTo = '/login') {
  const { user, isLoaded, isSignedIn } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push(redirectTo)
    }
  }, [isSignedIn, isLoaded, router, redirectTo])

  return { user, isLoading: !isLoaded }
} 