// Assessment Types
export interface AssessmentQuestion {
  id: string
  text: string
  type: 'multiple-choice' | 'scale' | 'boolean' | 'text'
  options?: string[]
  scale?: {
    min: number
    max: number
    labels: string[]
  }
  category: 'depression' | 'anxiety' | 'ptsd' | 'crisis' | 'wellness'
  weight: number
  crisisIndicator?: boolean
  followUpQuestions?: string[]
  required: boolean
}

export interface AssessmentResponse {
  questionId: string
  answer: string | number | boolean
  timestamp: Date
  category: string
}

export interface AssessmentSession {
  id: string
  userId: string
  startTime: Date
  endTime?: Date
  responses: AssessmentResponse[]
  currentQuestionIndex: number
  completed: boolean
  crisisDetected: boolean
  severity: 'minimal' | 'mild' | 'moderate' | 'severe' | 'crisis'
}

export interface AssessmentResult {
  sessionId: string
  userId: string
  completedAt: Date
  scores: {
    depression: number
    anxiety: number
    ptsd: number
  }
  overallSeverity: string
  recommendations: Recommendation[]
  crisisLevel: 'none' | 'low' | 'medium' | 'high' | 'immediate'
  nextSteps: string[]
}

export interface Recommendation {
  id: string
  title: string
  description: string
  type: 'exercise' | 'resource' | 'professional' | 'crisis'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string
  evidence: string
  actionUrl?: string
}

// User Types
export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  lastActive: Date
  preferences: UserPreferences
  emergencyContacts: EmergencyContact[]
  privacySettings: PrivacyConfig
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
  soundEnabled: boolean
  accessibility: AccessibilityConfig
  language: string
}

export interface AccessibilityConfig {
  reducedMotion: boolean
  highContrast: boolean
  largeText: boolean
  screenReader: boolean
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
  email?: string
}

export interface PrivacyConfig {
  dataSharing: boolean
  analytics: boolean
  crashReports: boolean
  exportData: boolean
}

// Exercise Types
export interface Exercise {
  id: string
  title: string
  description: string
  category: string
  duration: number // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  type: 'breathing' | 'meditation' | 'cbt' | 'physical' | 'mindfulness'
  instructions: string[]
  benefits: string[]
  scientificEvidence: string
  audioUrl?: string
  imageUrl?: string
  tags: string[]
}

// Journal Types
export type MoodRating = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface JournalEntry {
  id: string
  userId?: string
  timestamp: string
  mood: string
  moodRating: MoodRating
  content: string
  tags: string[]
  activities?: string[]
  sleepHours?: number
  stressLevel?: number
  gratitude?: string[]
  goals?: string[]
  insights?: string
  encrypted: boolean
}

// Crisis Types
export interface CrisisResource {
  id: string
  name: string
  type: 'hotline' | 'text' | 'chat' | 'website'
  contact: string
  description: string
  availability: string
  languages: string[]
  specialized: string[]
  priority: number
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  timestamp: Date
  type: 'info' | 'success' | 'warning' | 'crisis'
  read: boolean
  actionUrl?: string
}
