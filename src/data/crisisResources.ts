import { CrisisResource } from '@/types'

/**
 * PASSIVE RESOURCES & HOTLINES
 * This section contains contact information for professional support 
 * and emergency services.
 */
export const crisisResources: CrisisResource[] = [
  {
    id: '988',
    name: '988 Suicide & Crisis Lifeline',
    type: 'hotline',
    contact: '988',
    description: '24/7 free and confidential support for people in suicidal crisis or emotional distress',
    availability: '24/7',
    languages: ['English', 'Spanish'],
    specialized: ['Suicide prevention', 'Crisis intervention'],
    priority: 1
  },
  {
    id: 'crisis-text',
    name: 'Crisis Text Line',
    type: 'text',
    contact: 'Text HOME to 741741',
    description: 'Free 24/7 crisis support via text message',
    availability: '24/7',
    languages: ['English'],
    specialized: ['Crisis intervention'],
    priority: 1
  },
  {
    id: 'nami-helpline',
    name: 'NAMI HelpLine',
    type: 'hotline',
    contact: '1-800-950-6264',
    description: 'Peer-support service providing information, resource referrals and support',
    availability: 'Mon-Fri 10am-10pm ET',
    languages: ['English'],
    specialized: ['Mental health education'],
    priority: 2
  }
]

export const crisisWarningSigns = [
  'Talking about wanting to die or kill oneself',
  'Feeling hopeless or having no reason to live',
  'Talking about feeling trapped or in unbearable pain',
  'Withdrawing or feeling isolated',
  'Displaying extreme mood swings'
]

export const safetyPlanningSteps = [
  'Identify personal warning signs',
  'List internal coping strategies',
  'Identify supportive people/social settings',
  'List people who can help in a crisis',
  'Professional agencies to contact',
  'Making the environment safe'
]

// To avoid breaking CrisisSupport.tsx which expects this
export const immediateCopingStrategies = [
  { title: '4-7-8 Breathing', description: 'Inhale 4s, Hold 7s, Exhale 8s to calm the nervous system.' },
  { title: 'Grounding', description: 'Identify 5 things you see, 4 you feel, 3 you hear.' },
  { title: 'Cold Water', description: 'Splash cold water on your face to trigger the dive reflex.' }
]

export const emergencyContacts = [
  { name: 'Emergency Services', contact: '911' }
]
