import { Exercise } from '@/types'

/**
 * ACTIVE PRACTICES
 * This section contains evidence-based exercises that users can perform 
 * in the moment to manage their mental state.
 */
export const exercises: Exercise[] = [
  {
    id: 'breathing-4-7-8',
    title: '4-7-8 Breathing Technique',
    description: 'A natural tranquilizer for the nervous system that helps reduce anxiety and promotes sleep',
    category: 'breathing',
    duration: 5,
    difficulty: 'beginner',
    type: 'breathing',
    instructions: [
      'Sit or lie in a comfortable position',
      'Place the tip of your tongue against the roof of your mouth',
      'Exhale completely through your mouth',
      'Close your mouth and inhale quietly through your nose for 4 counts',
      'Hold your breath for 7 counts',
      'Exhale completely through your mouth for 8 counts',
      'Repeat this cycle 4 times'
    ],
    benefits: [
      'Reduces anxiety and stress',
      'Improves sleep quality',
      'Lowers blood pressure'
    ],
    scientificEvidence: 'Activates the parasympathetic nervous system (vagus nerve) to lower cortisol.',
    tags: ['breathing', 'anxiety', 'sleep']
  },
  {
    id: 'grounding-54321',
    title: '5-4-3-2-1 Grounding',
    description: 'A sensory exercise to pull you out of anxiety or dissociation and into the present moment',
    category: 'mindfulness',
    duration: 5,
    difficulty: 'beginner',
    type: 'mindfulness',
    instructions: [
      'Identify 5 things you can see around you',
      'Identify 4 things you can touch',
      'Identify 3 things you can hear',
      'Identify 2 things you can smell',
      'Identify 1 thing you can taste'
    ],
    benefits: [
      'Immediate anxiety reduction',
      'Stops dissociative episodes',
      'Resets sensory processing'
    ],
    scientificEvidence: 'Grounding techniques use sensory input to interrupt the "fight or flight" response.',
    tags: ['anxiety', 'grounding', 'panic']
  },
  {
    id: 'cbt-thought-challenge',
    title: 'Cognitive Reframing',
    description: 'A structured way to identify and challenge cognitive distortions',
    category: 'cbt',
    duration: 15,
    difficulty: 'intermediate',
    type: 'cbt',
    instructions: [
      'Identify the negative thought',
      'Look for evidence that supports the thought',
      'Look for evidence that contradicts the thought',
      'Develop a more balanced, realistic perspective'
    ],
    benefits: [
      'Reduces depressive rumination',
      'Builds mental resilience',
      'Improves emotional regulation'
    ],
    scientificEvidence: 'CBT is the "gold standard" for treating depression and anxiety by restructuring thoughts.',
    tags: ['cbt', 'depression', 'resilience']
  },
  {
    id: 'pmr-relaxation',
    title: 'Progressive Muscle Relaxation',
    description: 'Tensing and releasing muscle groups to achieve deep physical relaxation',
    category: 'physical',
    duration: 15,
    difficulty: 'beginner',
    type: 'physical',
    instructions: [
      'Start with your toes: tense them for 5 seconds, then release for 10',
      'Move to your calves, then thighs, then glutes',
      'Continue up to your stomach, chest, arms, and face',
      'Notice the contrast between tension and relaxation'
    ],
    benefits: [
      'Reduces physical manifestations of stress',
      'Helps with insomnia',
      'Relieves tension headaches'
    ],
    scientificEvidence: 'Shown to reduce heart rate and lower subjective stress levels.',
    tags: ['relaxation', 'stress', 'physical']
  }
]

export const exerciseCategories = [
  {
    id: 'breathing',
    name: 'Breathing',
    description: 'Techniques to regulate the nervous system',
    icon: '🫁',
    color: 'bg-blue-500/10 text-blue-400'
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    description: 'Present-moment awareness exercises',
    icon: '🌱',
    color: 'bg-teal-500/10 text-teal-400'
  },
  {
    id: 'cbt',
    name: 'Cognitive',
    description: 'Tools for reframing thought patterns',
    icon: '🧠',
    color: 'bg-primary/10 text-primary'
  },
  {
    id: 'physical',
    name: 'Somatic',
    description: 'Body-based relaxation techniques',
    icon: '💪',
    color: 'bg-orange-500/10 text-orange-400'
  }
]
