import { AssessmentQuestion } from '@/types'

export const assessmentQuestions: AssessmentQuestion[] = [
  // PHQ-9 (Patient Health Questionnaire-9) - Depression
  {
    id: 'phq9_1',
    text: 'Little interest or pleasure in doing things',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_2',
    text: 'Feeling down, depressed, or hopeless',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_3',
    text: 'Trouble falling or staying asleep, or sleeping too much',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_4',
    text: 'Feeling tired or having little energy',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_5',
    text: 'Poor appetite or overeating',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_6',
    text: 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_7',
    text: 'Trouble concentrating on things, such as reading the newspaper or watching television',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_8',
    text: 'Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'phq9_9',
    text: 'Thoughts that you would be better off dead or of hurting yourself in some way',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'depression',
    weight: 1,
    crisisIndicator: true,
    required: true
  },

  // GAD-7 (Generalized Anxiety Disorder-7) - Anxiety
  {
    id: 'gad7_1',
    text: 'Feeling nervous, anxious, or on edge',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_2',
    text: 'Not being able to stop or control worrying',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_3',
    text: 'Worrying too much about different things',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_4',
    text: 'Trouble relaxing',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_5',
    text: 'Being so restless that it is hard to sit still',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_6',
    text: 'Becoming easily annoyed or irritable',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'gad7_7',
    text: 'Feeling afraid as if something awful might happen',
    type: 'scale',
    scale: {
      min: 0,
      max: 3,
      labels: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    category: 'anxiety',
    weight: 1,
    crisisIndicator: false,
    required: true
  },

  // PCL-5 (PTSD Checklist for DSM-5) - PTSD (Selected key items for brevity, 1 from each cluster)
  {
    id: 'pcl5_1',
    text: 'Repeated, disturbing, and unwanted memories of the stressful experience?',
    type: 'scale',
    scale: {
      min: 0,
      max: 4,
      labels: ['Not at all', 'A little bit', 'Moderately', 'Quite a bit', 'Extremely']
    },
    category: 'ptsd',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'pcl5_6',
    text: 'Avoiding memories, thoughts, or feelings related to the stressful experience?',
    type: 'scale',
    scale: {
      min: 0,
      max: 4,
      labels: ['Not at all', 'A little bit', 'Moderately', 'Quite a bit', 'Extremely']
    },
    category: 'ptsd',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'pcl5_9',
    text: 'Having strong negative beliefs about yourself, other people, or the world?',
    type: 'scale',
    scale: {
      min: 0,
      max: 4,
      labels: ['Not at all', 'A little bit', 'Moderately', 'Quite a bit', 'Extremely']
    },
    category: 'ptsd',
    weight: 1,
    crisisIndicator: false,
    required: true
  },
  {
    id: 'pcl5_15',
    text: 'Having irritable behavior, angry outbursts, or acting aggressively?',
    type: 'scale',
    scale: {
      min: 0,
      max: 4,
      labels: ['Not at all', 'A little bit', 'Moderately', 'Quite a bit', 'Extremely']
    },
    category: 'ptsd',
    weight: 1,
    crisisIndicator: false,
    required: true
  }
]

export const crisisQuestions: AssessmentQuestion[] = [
  {
    id: 'crisis_1',
    text: 'Are you currently thinking about ending your life?',
    type: 'boolean',
    category: 'crisis',
    weight: 10,
    crisisIndicator: true,
    required: true
  },
  {
    id: 'crisis_2',
    text: 'Do you have a plan for how you would do it?',
    type: 'boolean',
    category: 'crisis',
    weight: 10,
    crisisIndicator: true,
    required: true
  },
  {
    id: 'crisis_3',
    text: 'Do you have the means (e.g., pills, weapon) to carry out your plan?',
    type: 'boolean',
    category: 'crisis',
    weight: 10,
    crisisIndicator: true,
    required: true
  }
]

export const scoringAlgorithms = {
  depression: {
    name: 'PHQ-9',
    ranges: [
      { min: 0, max: 4, severity: 'minimal', label: 'None-minimal depression' },
      { min: 5, max: 9, severity: 'mild', label: 'Mild depression' },
      { min: 10, max: 14, severity: 'moderate', label: 'Moderate depression' },
      { min: 15, max: 19, severity: 'moderately severe', label: 'Moderately severe depression' },
      { min: 20, max: 27, severity: 'severe', label: 'Severe depression' }
    ],
    maxScore: 27
  },
  anxiety: {
    name: 'GAD-7',
    ranges: [
      { min: 0, max: 4, severity: 'minimal', label: 'Minimal anxiety' },
      { min: 5, max: 9, severity: 'mild', label: 'Mild anxiety' },
      { min: 10, max: 14, severity: 'moderate', label: 'Moderate anxiety' },
      { min: 15, max: 21, severity: 'severe', label: 'Severe anxiety' }
    ],
    maxScore: 21
  },
  ptsd: {
    name: 'PCL-5 (Shortened)',
    ranges: [
      { min: 0, max: 4, severity: 'minimal', label: 'Minimal symptoms' },
      { min: 5, max: 8, severity: 'mild', label: 'Mild symptoms' },
      { min: 9, max: 12, severity: 'moderate', label: 'Moderate symptoms' },
      { min: 13, max: 16, severity: 'severe', label: 'Significant symptoms' }
    ],
    maxScore: 16
  }
}

export const crisisThresholds = {
  immediate: { score: 25 },
  high: { score: 20 },
  medium: { score: 15 },
  low: { score: 10 }
}
