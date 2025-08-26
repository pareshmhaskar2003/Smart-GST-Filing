'use client'

import { SignedIn, SignedOut } from '@clerk/nextjs'
import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
  redirectTo?: string
}

export function ProtectedRoute({ children, redirectTo = '/login' }: ProtectedRouteProps) {
  const router = useRouter()

  return (
    <>
      <SignedIn>
        {children}
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn redirectUrl={redirectTo} />
      </SignedOut>
    </>
  )
}

function RedirectToSignIn({ redirectUrl }: { redirectUrl: string }) {
  const router = useRouter()

  useEffect(() => {
    router.push(redirectUrl)
  }, [router, redirectUrl])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-sm text-gray-600">Redirecting to sign in...</p>
      </div>
    </div>
  )
} 