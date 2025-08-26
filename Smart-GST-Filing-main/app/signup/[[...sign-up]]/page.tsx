"use client"

import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SignUp 
          appearance={{
            elements: {
              formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
              card: 'shadow-xl border-0',
              headerTitle: 'text-2xl font-bold',
              headerSubtitle: 'text-gray-600',
              socialButtonsBlockButton: 'bg-white border border-gray-300 hover:bg-gray-50',
              socialButtonsBlockButtonText: 'text-gray-700',
              formFieldInput: 'border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
              formFieldLabel: 'text-sm font-medium text-gray-700',
              footerActionLink: 'text-blue-600 hover:text-blue-800',
            },
            variables: {
              colorPrimary: '#2563eb',
              colorBackground: '#ffffff',
              colorText: '#1f2937',
              colorTextSecondary: '#6b7280',
            },
          }}
          redirectUrl="/setup-business"
          signInUrl="/login"
        />
      </div>
    </div>
  )
}
