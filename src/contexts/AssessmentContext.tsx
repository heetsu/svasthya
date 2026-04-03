import { createContext, useContext, useReducer, type ReactNode } from 'react'
import { 
  AssessmentQuestion, 
  AssessmentResponse, 
  AssessmentSession, 
  AssessmentResult 
} from '@/types'
import { assessmentQuestions, crisisQuestions } from '@/data/assessments'
import { 
  calculateCategoryScores, 
  calculateOverallSeverity, 
  calculateCrisisLevel,
  generateRecommendations,
  generateNextSteps,
  getAssessmentInsights
} from '@/lib/assessment'

interface AssessmentState {
  currentSession: AssessmentSession | null
  currentQuestionIndex: number
  questions: AssessmentQuestion[]
  responses: AssessmentResponse[]
  isComplete: boolean
  isLoading: boolean
  error: string | null
  showCrisisQuestions: boolean
  crisisDetected: boolean
}

type AssessmentAction =
  | { type: 'START_ASSESSMENT'; payload: { userId: string } }
  | { type: 'SET_QUESTION_INDEX'; payload: number }
  | { type: 'ADD_RESPONSE'; payload: AssessmentResponse }
  | { type: 'UPDATE_RESPONSE'; payload: { questionId: string; answer: string | number | boolean } }
  | { type: 'COMPLETE_ASSESSMENT'; payload: AssessmentResult }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_ASSESSMENT' }
  | { type: 'DETECT_CRISIS' }
  | { type: 'SHOW_CRISIS_QUESTIONS' }

const initialState: AssessmentState = {
  currentSession: null,
  currentQuestionIndex: 0,
  questions: assessmentQuestions,
  responses: [],
  isComplete: false,
  isLoading: false,
  error: null,
  showCrisisQuestions: false,
  crisisDetected: false
}

function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
  switch (action.type) {
    case 'START_ASSESSMENT':
      return {
        ...state,
        currentSession: {
          id: `session_${Date.now()}`,
          userId: action.payload.userId,
          startTime: new Date(),
          responses: [],
          currentQuestionIndex: 0,
          completed: false,
          crisisDetected: false,
          severity: 'minimal'
        },
        currentQuestionIndex: 0,
        responses: [],
        isComplete: false,
        error: null,
        showCrisisQuestions: false,
        crisisDetected: false
      }

    case 'SET_QUESTION_INDEX':
      return {
        ...state,
        currentQuestionIndex: action.payload
      }

    case 'ADD_RESPONSE':
      const existingResponseIndex = state.responses.findIndex(
        r => r.questionId === action.payload.questionId
      )
      
      let newResponses: AssessmentResponse[]
      if (existingResponseIndex >= 0) {
        newResponses = [...state.responses]
        newResponses[existingResponseIndex] = action.payload
      } else {
        newResponses = [...state.responses, action.payload]
      }

      return {
        ...state,
        responses: newResponses
      }

    case 'UPDATE_RESPONSE':
      const updatedResponses = state.responses.map(response =>
        response.questionId === action.payload.questionId
          ? { ...response, answer: action.payload.answer }
          : response
      )

      return {
        ...state,
        responses: updatedResponses
      }

    case 'COMPLETE_ASSESSMENT':
      return {
        ...state,
        isComplete: true,
        isLoading: false,
        currentSession: state.currentSession ? {
          ...state.currentSession,
          completed: true,
          endTime: new Date()
        } : null
      }

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      }

    case 'RESET_ASSESSMENT':
      return {
        ...initialState,
        questions: assessmentQuestions
      }

    case 'DETECT_CRISIS':
      return {
        ...state,
        crisisDetected: true
      }

    case 'SHOW_CRISIS_QUESTIONS':
      return {
        ...state,
        showCrisisQuestions: true,
        questions: [...assessmentQuestions, ...crisisQuestions]
      }

    default:
      return state
  }
}

interface AssessmentContextType {
  state: AssessmentState
  startAssessment: (userId: string) => void
  nextQuestion: () => void
  previousQuestion: () => void
  addResponse: (questionId: string, answer: string | number | boolean) => void
  updateResponse: (questionId: string, answer: string | number | boolean) => void
  completeAssessment: () => AssessmentResult | null
  resetAssessment: () => void
  getCurrentQuestion: () => AssessmentQuestion | null
  getProgress: () => number
  getEstimatedTimeRemaining: () => number
  checkCrisisIndicators: () => boolean
  showCrisisQuestions: () => void
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined)

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(assessmentReducer, initialState)

  const startAssessment = (userId: string) => {
    dispatch({ type: 'START_ASSESSMENT', payload: { userId } })
  }

  const nextQuestion = () => {
    if (state.currentQuestionIndex < state.questions.length - 1) {
      dispatch({ type: 'SET_QUESTION_INDEX', payload: state.currentQuestionIndex + 1 })
    }
  }

  const previousQuestion = () => {
    if (state.currentQuestionIndex > 0) {
      dispatch({ type: 'SET_QUESTION_INDEX', payload: state.currentQuestionIndex - 1 })
    }
  }

  const addResponse = (questionId: string, answer: string | number | boolean) => {
    const response: AssessmentResponse = {
      questionId,
      answer,
      timestamp: new Date(),
      category: state.questions.find(q => q.id === questionId)?.category || 'unknown'
    }

    dispatch({ type: 'ADD_RESPONSE', payload: response })

    if (checkCrisisIndicators()) {
      dispatch({ type: 'DETECT_CRISIS' })
    }
  }

  const updateResponse = (questionId: string, answer: string | number | boolean) => {
    dispatch({ type: 'UPDATE_RESPONSE', payload: { questionId, answer } })
  }

  const completeAssessment = (): AssessmentResult | null => {
    if (!state.currentSession || state.responses.length === 0) {
      return null
    }

    try {
      dispatch({ type: 'SET_LOADING', payload: true })

      const scores = calculateCategoryScores(state.responses, state.questions)
      const overallSeverity = calculateOverallSeverity(scores)
      const crisisLevel = calculateCrisisLevel(state.responses, scores)

      const recommendations = generateRecommendations(scores, crisisLevel)
      const nextSteps = generateNextSteps(crisisLevel, recommendations)
      void getAssessmentInsights(state.responses, scores)

      const result: AssessmentResult = {
        sessionId: state.currentSession.id,
        userId: state.currentSession.userId,
        completedAt: new Date(),
        scores,
        overallSeverity,
        recommendations,
        crisisLevel,
        nextSteps
      }

      dispatch({ type: 'COMPLETE_ASSESSMENT', payload: result })
      return result

    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to complete assessment' })
      return null
    }
  }

  const resetAssessment = () => {
    dispatch({ type: 'RESET_ASSESSMENT' })
  }

  const getCurrentQuestion = (): AssessmentQuestion | null => {
    if (state.currentQuestionIndex >= 0 && state.currentQuestionIndex < state.questions.length) {
      return state.questions[state.currentQuestionIndex]
    }
    return null
  }

  const getProgress = (): number => {
    return Math.round((state.currentQuestionIndex / state.questions.length) * 100)
  }

  const getEstimatedTimeRemaining = (): number => {
    const remainingQuestions = state.questions.length - state.currentQuestionIndex
    const averageTimePerQuestion = 30
    return Math.ceil((remainingQuestions * averageTimePerQuestion) / 60)
  }

  const checkCrisisIndicators = (): boolean => {
    const crisisKeywords = [
      'suicide', 'kill', 'die', 'end life', 'harm', 'hurt', 'hopeless',
      'no reason to live', 'unbearable', 'escape', 'relief'
    ]

    return state.responses.some(response => {
      const answer = response.answer.toString().toLowerCase()
      return crisisKeywords.some(keyword => answer.includes(keyword))
    })
  }

  const showCrisisQuestions = () => {
    if (state.crisisDetected && !state.showCrisisQuestions) {
      dispatch({ type: 'SHOW_CRISIS_QUESTIONS' })
    }
  }

  const contextValue: AssessmentContextType = {
    state,
    startAssessment,
    nextQuestion,
    previousQuestion,
    addResponse,
    updateResponse,
    completeAssessment,
    resetAssessment,
    getCurrentQuestion,
    getProgress,
    getEstimatedTimeRemaining,
    checkCrisisIndicators,
    showCrisisQuestions
  }

  return (
    <AssessmentContext.Provider value={contextValue}>
      {children}
    </AssessmentContext.Provider>
  )
}

export function useAssessment() {
  const context = useContext(AssessmentContext)
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider')
  }
  return context
}
