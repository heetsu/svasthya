import CryptoJS from 'crypto-js'

const ENCRYPTION_VERSION = '1.0'
const KEY_SIZE = 256
const ITERATIONS = 100000
const SALT_SIZE = 128

export interface EncryptedData {
  data: string
  iv: string
  salt: string
  version: string
}

export interface EncryptionKey {
  key: string
  salt: string
  iterations: number
}

export function generateSalt(): string {
  return CryptoJS.lib.WordArray.random(SALT_SIZE / 8).toString()
}

export function deriveKey(password: string, salt: string, iterations: number = ITERATIONS): string {
  return CryptoJS.PBKDF2(password, salt, {
    keySize: KEY_SIZE / 32,
    iterations: iterations
  }).toString()
}

export function encryptData(data: string, password: string): EncryptedData {
  try {
    const salt = generateSalt()
    const key = deriveKey(password, salt, ITERATIONS)
    const iv = CryptoJS.lib.WordArray.random(16).toString()
    
    const encrypted = CryptoJS.AES.encrypt(data, key, {
      iv: CryptoJS.enc.Hex.parse(iv),
      // CryptoJS's published typings do not expose GCM; use explicit CBC
      // to match the mode CryptoJS actually supports here.
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    })
    
    return {
      data: encrypted.toString(),
      iv: iv,
      salt: salt,
      version: ENCRYPTION_VERSION
    }
  } catch (error) {
    console.error('Encryption failed:', error)
    throw new Error('Failed to encrypt data')
  }
}

export function decryptData(encryptedData: EncryptedData, password: string): string {
  try {
    const key = deriveKey(password, encryptedData.salt, ITERATIONS)
    
    const decrypted = CryptoJS.AES.decrypt(encryptedData.data, key, {
      iv: CryptoJS.enc.Hex.parse(encryptedData.iv),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    })
    
    return decrypted.toString(CryptoJS.enc.Utf8)
  } catch (error) {
    console.error('Decryption failed:', error)
    throw new Error('Failed to decrypt data. Check your password.')
  }
}

export function encryptObject<T>(obj: T, password: string): EncryptedData {
  const jsonString = JSON.stringify(obj)
  return encryptData(jsonString, password)
}

export function decryptObject<T>(encryptedData: EncryptedData, password: string): T {
  const decryptedString = decryptData(encryptedData, password)
  return JSON.parse(decryptedString) as T
}

export function generateSecurePassword(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < 32; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

export function hashPassword(password: string): string {
  return CryptoJS.SHA256(password).toString()
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

export function encryptForStorage<T>(key: string, data: T, masterPassword: string): void {
  try {
    const encrypted = encryptObject(data, masterPassword)
    localStorage.setItem(key, JSON.stringify(encrypted))
  } catch (error) {
    console.error('Failed to encrypt data for storage:', error)
    throw new Error('Failed to save encrypted data')
  }
}

export function decryptFromStorage<T>(key: string, masterPassword: string): T | null {
  try {
    const encryptedData = localStorage.getItem(key)
    if (!encryptedData) return null
    
    const parsed = JSON.parse(encryptedData) as EncryptedData
    return decryptObject<T>(parsed, masterPassword)
  } catch (error) {
    console.error('Failed to decrypt data from storage:', error)
    return null
  }
}

export function hasEncryptedData(key: string): boolean {
  try {
    const data = localStorage.getItem(key)
    if (!data) return false
    
    const parsed = JSON.parse(data)
    return parsed && parsed.version && parsed.data && parsed.iv && parsed.salt
  } catch {
    return false
  }
}

export function exportEncryptedData(key: string): string | null {
  try {
    const data = localStorage.getItem(key)
    if (!data) return null
    
    const parsed = JSON.parse(data)
    if (parsed && parsed.version && parsed.data && parsed.iv && parsed.salt) {
      return data
    }
    return null
  } catch {
    return null
  }
}

export function importEncryptedData(key: string, encryptedData: string): boolean {
  try {
    const parsed = JSON.parse(encryptedData)
    if (parsed && parsed.version && parsed.data && parsed.iv && parsed.salt) {
      localStorage.setItem(key, encryptedData)
      return true
    }
    return false
  } catch {
    return false
  }
}

export function wipeEncryptedData(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to wipe encrypted data:', error)
  }
}

export function getEncryptionInfo(key: string): { version: string; hasData: boolean } | null {
  try {
    const data = localStorage.getItem(key)
    if (!data) return null
    
    const parsed = JSON.parse(data)
    if (parsed && parsed.version) {
      return {
        version: parsed.version,
        hasData: !!(parsed.data && parsed.iv && parsed.salt)
      }
    }
    return null
  } catch {
    return null
  }
}
