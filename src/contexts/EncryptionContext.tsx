import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { 
  encryptForStorage, 
  decryptFromStorage, 
  hasEncryptedData,
  exportEncryptedData,
  importEncryptedData,
  wipeEncryptedData,
  getEncryptionInfo
} from '@/lib/encryption'

interface EncryptionState {
  masterPassword: string | null
  isUnlocked: boolean
  encryptionKey: string | null
  hasStoredData: boolean
  isLoading: boolean
  error: string | null
}

interface EncryptionContextType {
  state: EncryptionState
  setMasterPassword: (password: string) => void
  unlock: (password: string) => boolean
  lock: () => void
  encryptData: <T>(key: string, data: T) => boolean
  decryptData: <T>(key: string) => T | null
  exportData: (key: string) => string | null
  importData: (key: string, encryptedData: string) => boolean
  wipeData: (key: string) => void
  checkDataExists: (key: string) => boolean
  getDataInfo: (key: string) => { version: string; hasData: boolean } | null
  clearError: () => void
}

const EncryptionContext = createContext<EncryptionContextType | undefined>(undefined)

export function EncryptionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EncryptionState>({
    masterPassword: null,
    isUnlocked: false,
    encryptionKey: null,
    hasStoredData: false,
    isLoading: false,
    error: null
  })

  useEffect(() => {
    const checkExistingData = () => {
      const hasData = hasEncryptedData('svasthya_user_data') || 
                     hasEncryptedData('svasthya_assessments') ||
                     hasEncryptedData('svasthya_journal')
      
      setState(prev => ({ ...prev, hasStoredData: hasData }))
    }

    checkExistingData()
  }, [])

  const setMasterPassword = (password: string) => {
    setState(prev => ({ 
      ...prev, 
      masterPassword: password,
      encryptionKey: password
    }))
  }

  const unlock = (password: string): boolean => {
    try {
      setState(prev => ({ 
        ...prev, 
        masterPassword: password,
        encryptionKey: password,
        isUnlocked: true,
        error: null
      }))
      return true
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to unlock encryption',
        isUnlocked: false
      }))
      return false
    }
  }

  const lock = () => {
    setState(prev => ({ 
      ...prev, 
      isUnlocked: false,
      masterPassword: null,
      encryptionKey: null
    }))
  }

  const encryptData = <T,>(key: string, data: T): boolean => {
    if (!state.encryptionKey) {
      setState(prev => ({ ...prev, error: 'Encryption not unlocked' }))
      return false
    }

    try {
      encryptForStorage(key, data, state.encryptionKey)
      return true
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to encrypt data' 
      }))
      return false
    }
  }

  const decryptData = <T,>(key: string): T | null => {
    if (!state.encryptionKey) {
      setState(prev => ({ ...prev, error: 'Encryption not unlocked' }))
      return null
    }

    try {
      return decryptFromStorage(key, state.encryptionKey)
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to decrypt data. Check your password.' 
      }))
      return null
    }
  }

  const exportData = (key: string): string | null => {
    if (!state.encryptionKey) {
      setState(prev => ({ ...prev, error: 'Encryption not unlocked' }))
      return null
    }

    try {
      return exportEncryptedData(key)
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to export data' 
      }))
      return null
    }
  }

  const importData = (key: string, encryptedData: string): boolean => {
    if (!state.encryptionKey) {
      setState(prev => ({ ...prev, error: 'Encryption not unlocked' }))
      return false
    }

    try {
      const success = importEncryptedData(key, encryptedData)
      if (success) {
        setState(prev => ({ ...prev, hasStoredData: true }))
      }
      return success
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to import data' 
      }))
      return false
    }
  }

  const wipeData = (key: string) => {
    try {
      wipeEncryptedData(key)
      setState(prev => ({ ...prev, hasStoredData: false }))
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        error: 'Failed to wipe data' 
      }))
    }
  }

  const checkDataExists = (key: string): boolean => {
    return hasEncryptedData(key)
  }

  const getDataInfo = (key: string) => {
    return getEncryptionInfo(key)
  }

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }))
  }

  const contextValue: EncryptionContextType = {
    state,
    setMasterPassword,
    unlock,
    lock,
    encryptData,
    decryptData,
    exportData,
    importData,
    wipeData,
    checkDataExists,
    getDataInfo,
    clearError
  }

  return (
    <EncryptionContext.Provider value={contextValue}>
      {children}
    </EncryptionContext.Provider>
  )
}

export function useEncryption() {
  const context = useContext(EncryptionContext)
  if (context === undefined) {
    throw new Error('useEncryption must be used within an EncryptionProvider')
  }
  return context
}
