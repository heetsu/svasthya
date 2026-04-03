import { 
  AssessmentQuestion, 
  AssessmentResponse, 
  AssessmentResult, 
  Recommendation 
} from '@/types'
import { scoringAlgorithms } from '@/data/assessments'

type AssessmentScores = AssessmentResult['scores']
type ScoredCategory = keyof AssessmentScores

const scoredCategories: ScoredCategory[] = ['depression', 'anxiety', 'ptsd']

function isScoredCategory(category: AssessmentQuestion['category']): category is ScoredCategory {
  return scoredCategories.includes(category as ScoredCategory)
}

/**
 * Calculate scores for each clinical category
 */
export function calculateCategoryScores(
  responses: AssessmentResponse[],
  questions: AssessmentQuestion[]
): AssessmentScores {
  const scores: AssessmentScores = {
    depression: 0,
    anxiety: 0,
    ptsd: 0
  }

  responses.forEach(response => {
    const question = questions.find(q => q.id === response.questionId)
    if (question && isScoredCategory(question.category)) {
      const category = question.category
      const weight = question.weight
      let answerValue = 0

      if (question.type === 'scale') {
        answerValue = Number(response.answer)
      } else if (question.type === 'boolean') {
        answerValue = response.answer === true ? 1 : 0
      }

      scores[category] += answerValue * weight
    }
  })

  return scores
}

/**
 * Determine severity level based on standardized scores
 */
export function getSeverityLevel(category: string, score: number): string {
  const algorithm = (scoringAlgorithms as any)[category]
  if (!algorithm) return 'unknown'

  for (const range of algorithm.ranges) {
    if (score >= range.min && score <= range.max) {
      return range.severity
    }
  }

  return 'unknown'
}

export function getSeverityLabel(category: string, score: number): string {
  const algorithm = (scoringAlgorithms as any)[category]
  if (!algorithm) return 'Unknown'

  for (const range of algorithm.ranges) {
    if (score >= range.min && score <= range.max) {
      return range.label
    }
  }

  return 'Unknown'
}

/**
 * Calculate normalized overall severity
 */
export function calculateOverallSeverity(scores: Record<string, number>): string {
  let totalNormalized = 0
  const categories = Object.keys(scores)

  categories.forEach(cat => {
    const algo = (scoringAlgorithms as any)[cat]
    if (algo) {
      totalNormalized += (scores[cat] / algo.maxScore) * 100
    }
  })

  const averagePercentage = totalNormalized / categories.length

  if (averagePercentage >= 75) return 'severe'
  if (averagePercentage >= 50) return 'moderate'
  if (averagePercentage >= 25) return 'mild'
  return 'minimal'
}

export function detectCrisisIndicators(responses: AssessmentResponse[]): boolean {
  const crisisKeywords = [
    'suicide', 'kill', 'die', 'end life', 'harm', 'hurt', 'hopeless'
  ]

  return responses.some(response => {
    const answer = response.answer.toString().toLowerCase()
    return crisisKeywords.some(keyword => answer.includes(keyword))
  })
}

export function calculateCrisisLevel(
  responses: AssessmentResponse[],
  scores: AssessmentScores
): 'none' | 'low' | 'medium' | 'high' | 'immediate' {
  if (detectCrisisIndicators(responses)) return 'immediate'

  const depressionAlgo = scoringAlgorithms.depression
  const depPercentage = (scores.depression / depressionAlgo.maxScore) * 100

  if (depPercentage >= 80) return 'high'
  if (depPercentage >= 50) return 'medium'
  if (depPercentage >= 20) return 'low'
  
  return 'none'
}

/**
 * Generate clinically-aligned recommendations
 */
export function generateRecommendations(
  scores: AssessmentScores,
  crisisLevel: string
): Recommendation[] {
  const recommendations: Recommendation[] = []

  if (crisisLevel === 'immediate' || crisisLevel === 'high') {
    recommendations.push({
      id: 'crisis-immediate',
      title: 'Immediate Crisis Protocol',
      description: 'Your responses indicate a need for immediate support. Please reach out to a crisis professional.',
      type: 'crisis',
      priority: 'urgent',
      category: 'crisis',
      evidence: 'Clinical crisis threshold reached',
      actionUrl: '/crisis-support'
    })
  }

  Object.entries(scores).forEach(([category, score]) => {
    const severity = getSeverityLevel(category, score)
    
    if (severity === 'severe' || severity === 'moderately severe') {
      recommendations.push({
        id: `prof-${category}`,
        title: `Clinical Consultation: ${category.toUpperCase()}`,
        description: `Symptoms are in the clinically significant range. A professional evaluation is recommended.`,
        type: 'professional',
        priority: 'high',
        category: category,
        evidence: `Based on standardized ${category.toUpperCase()} scoring`
      })
    }
  })

  // General Wellness
  recommendations.push({
    id: 'daily-resilience',
    title: 'Daily Resilience Practice',
    description: 'Engage in active breathing and mindfulness to maintain mental equilibrium.',
    type: 'exercise',
    priority: 'low',
    category: 'wellness',
    evidence: 'Preventative care',
    actionUrl: '/exercises'
  })

  return recommendations
}

export function generateNextSteps(
  crisisLevel: string,
  _recommendations: Recommendation[]
): string[] {
  if (crisisLevel === 'immediate') {
    return [
      'Call 988 (Suicide & Crisis Lifeline) now',
      'Contact emergency services or go to the ER',
      'Inform a trusted person of your current state'
    ]
  }

  if (crisisLevel === 'high' || crisisLevel === 'medium') {
    return [
      'Schedule an appointment with a therapist',
      'Use the grounding tools in the Practices section',
      'Track your mood pulse daily'
    ]
  }

  return [
    'Establish a consistent sleep routine',
    'Practice 4-7-8 breathing when feeling tension',
    'Review educational resources on mental resilience'
  ]
}

export function getAssessmentInsights(
  _responses: AssessmentResponse[],
  scores: AssessmentScores
): string[] {
  const insights: string[] = []
  if (scores.depression > 10) insights.push('Persistent low mood detected. Prioritize restorative rest.')
  if (scores.anxiety > 10) insights.push('Elevated anxiety levels. Practice somatic grounding.')
  return insights
}
