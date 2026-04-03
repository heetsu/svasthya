import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { initializeGSAP, cleanupGSAP } from '@/lib/gsap'

// Context interface
interface GSAPContextType {
  initialize: () => void
  cleanup: () => void
}

// Create context
const GSAPContext = createContext<GSAPContextType | undefined>(undefined)

// Provider component
export function GSAPProvider({ children }: { children: ReactNode }) {
  // Initialize GSAP on mount
  useEffect(() => {
    initializeGSAP()

    // Cleanup on unmount
    return () => {
      cleanupGSAP()
    }
  }, [])

  // Context value
  const contextValue: GSAPContextType = {
    initialize: initializeGSAP,
    cleanup: cleanupGSAP
  }

  return (
    <GSAPContext.Provider value={contextValue}>
      {children}
    </GSAPContext.Provider>
  )
}

// Custom hook to use GSAP context
export function useGSAP() {
  const context = useContext(GSAPContext)
  if (context === undefined) {
    throw new Error('useGSAP must be used within a GSAPProvider')
  }
  return context
}
