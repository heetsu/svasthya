/**
 * Svasthya central configuration.
 * Shared site metadata, UI strings, clinical labels, and AI settings live here.
 */

export const SITE_CONFIG = {
  name: 'Svasthya',
  version: '1.0.0-MVP',
  tagline: 'Private mental wellness, designed to stay with you.',
  description: 'A calm, local-first mental wellness companion for reflection, check-ins, and support.',
  navigation: {
    dashboard: 'Dashboard',
    assessment: 'Check-in',
    exercises: 'Exercises',
    resources: 'Library',
    chat: 'Support',
    profile: 'Profile',
    journal: 'Journal',
  },
  links: {
    privacy: '#',
    methodology: '#',
    legal: '#',
    contact: '#',
  },
}

export const STRINGS = {
  landing: {
    versionBadge: 'Private beta / Local-first care',
    heroTitle: 'Mental wellness support that feels private, calm, and usable.',
    heroSubtitle:
      'Track your patterns, journal safely, and reach for grounded support from one thoughtful space that keeps your data on your device.',
    openVault: 'Create your space',
    resumeStream: 'Continue',
    ourProtocol: 'Why Svasthya',
    featureTitle: 'Built to help you slow down, notice patterns, and take the next useful step.',
    featureDesc:
      'The experience is intentionally quiet: clear check-ins, practical exercises, and private reflection without the noise of a social feed.',
    metrics: [
      { label: 'Stored locally', value: '100%' },
      { label: 'Core frameworks', value: '3' },
      { label: 'Guided exercises', value: '12+' },
      { label: 'Private sessions', value: '24/7' },
    ],
    ctaTitle: 'Start with one honest check-in.',
    ctaButton: 'Open Svasthya',
    ctaFooter: 'Local-first / Private by design',
    footer: {
      integrated: 'A private mental wellness workspace',
      privacy: 'Privacy',
      framework: 'Methods',
      security: 'Security',
    },
    badges: {
      hipaa: 'PRIVATE BY DESIGN',
      clinical: 'CLINICAL FRAMEWORKS',
      aes: 'ON-DEVICE DATA',
    },
    featureCards: [
      {
        title: 'Clear check-ins',
        desc: 'Structured assessments help you understand where you are without making the process feel clinical or cold.',
      },
      {
        title: 'Private reflection',
        desc: 'Journal entries and progress history stay close to you, with privacy treated as a product feature.',
      },
      {
        title: 'Practical support',
        desc: 'Exercises, resources, and AI guidance are designed to be useful in the moment, not just impressive on paper.',
      },
    ],
  },

  dashboard: {
    greeting: (name: string) => `Welcome back, ${name || 'there'}`,
    ecosystemStatus: 'Private and secure',
    weeklyLog: 'Last 7 days',
    stats: {
      streak: { label: 'Check-in streak', unit: 'days' },
      mood: { label: 'Average mood', unit: '/ 10' },
      entries: { label: 'Journal entries', unit: 'saved' },
    },
    chart: {
      title: 'Mood trend',
      subtitle: 'Last 7 days',
      activePulse: 'Live view',
    },
    sections: {
      protocols: 'Quick actions',
      temporalStream: 'Recent activity',
      synthesis: 'Today\'s note',
      recalibration: 'Weekly rhythm',
    },
    actions: {
      accessAll: 'View all',
      initialize: 'Get started',
    },
    activity: {
      journal: 'Journal saved',
      assessment: (severity: string) =>
        `${severity.charAt(0).toUpperCase() + severity.slice(1)} assessment completed`,
      vaultRecord: 'Saved locally',
    },
    insight: {
      title: 'A gentle nudge',
      message:
        'Short, consistent check-ins usually beat perfect routines. If you have a minute, a quick journal entry could help you close the loop on today.',
    },
    recalibration: {
      title: 'Steady routine',
      progress: '65%',
      cycles: '3 habits in progress',
    },
    vaultStatus: {
      title: 'Local vault active',
      subtitle: 'Stored on this device',
    },
  },

  chat: {
    title: 'Support',
    active: 'Available',
    secureVault: 'Private session',
    howCanISupport: 'What would feel helpful right now?',
    placeholder: (hasMetrics: boolean) =>
      hasMetrics
        ? 'Ask for grounding, reflection, or help making sense of your latest check-in...'
        : 'Ask for grounding, reflection, or help thinking through what you are feeling...',
    analyzeMetrics: 'Use latest check-in',
    suggestedPrompts: [
      {
        label: 'Ground me',
        text: 'I feel anxious right now. Please guide me through a short grounding exercise.',
      },
      {
        label: 'Help me sleep',
        text: 'My mind feels busy and I am struggling to settle down for sleep. What can I try?',
      },
      {
        label: 'Reframe a thought',
        text: 'Help me look at one recurring negative thought in a more balanced way.',
      },
    ],
    secureNote: 'Stored with your session on this device',
    protocol: 'Guided by clinical best practices',
    insertMetricsButton: 'Insert latest check-in',
  },

  auth: {
    subtitle: 'Private mental wellness, kept on your device.',
    createId: 'Create your space',
    resumeSession: 'Welcome back',
    labels: {
      name: 'Name',
      email: 'Email',
      password: 'Password',
    },
    placeholders: {
      name: 'How should we address you?',
      email: 'name@example.local',
      password: 'Enter your password',
    },
    buttons: {
      initialize: 'Create account',
      openVault: 'Sign in',
    },
    toggle: {
      signup: {
        question: 'Already have an account?',
        action: 'Sign in',
      },
      login: {
        question: 'New here?',
        action: 'Create one',
      },
    },
    notifications: {
      welcome: {
        title: 'Welcome to Svasthya',
        message: (name: string) => `Welcome, ${name || 'there'}. Your private space is ready.`,
      },
      resume: {
        title: 'Signed in',
        message: 'Welcome back to your private space.',
      },
    },
    encryptionNote:
      'Your data stays on this device. There is no cloud account required to use the core experience.',
  },

  exercises: {
    title: 'Exercises',
    subtitle: 'Short guided practices for grounding, breathing, attention, and cognitive reset.',
    calibrating: 'Preparing your library...',
    personalSuggestion: 'Suggested for today',
    prioritizeBased: 'Showing {category} practices that may fit your recent check-in.',
    applyFilter: 'Use filter',
    searchPlaceholder: 'Search exercises...',
    activeProtocol: 'Session in progress',
    terminateSession: 'End session',
    expectedOutcomes: 'What this can help with',
    scientificFoundation: 'Why these exercises',
    foundationText:
      'These practices draw from evidence-based approaches such as CBT, mindfulness, grounding, breath regulation, and gentle somatic techniques. They are designed to be practical, short, and easy to return to when you need them most.',
  },

  assessment: {
    title: 'Check-in',
    protocolLabel: 'Check-in',
    progress: 'Progress',
    timeRemaining: '~{minutes} min remaining',
    initializing: 'Preparing your questions...',
    categoryLabels: {
      depression: 'depression',
      anxiety: 'anxiety',
      ptsd: 'ptsd',
    },
    sensitiveContent: 'Sensitive topic',
    submit: 'Finish check-in',
    continue: 'Continue',
    encryptionNote: 'Your responses stay private on this device',
    notifications: {
      screeningLogged: {
        title: 'Check-in saved',
        message: (severity: string) =>
          `Your responses were saved locally. Overall severity: ${severity}.`,
      },
    },
  },

  assessmentResults: {
    emptyTitle: 'No results yet',
    startButton: 'Start check-in',
    title: 'Your check-in results',
    subtitle: 'A simple snapshot based on your latest responses.',
    severityTitle: 'Overall severity',
    integratedMetric: 'A combined view across the questionnaires in this check-in.',
    recommendationsTitle: 'Suggested next steps',
    initialize: 'Open',
    integrityTitle: 'A note on interpretation',
    integrityText:
      'These results are for self-reflection and pattern tracking. They do not replace diagnosis, treatment, or individualized care from a licensed professional.',
    crisis: {
      title: 'You may need immediate support',
      message:
        'Your responses suggest a high level of distress. Please reach for immediate support if you feel unsafe or overwhelmed.',
      button: 'Open crisis support',
    },
    clinicalMetric: 'Clinical scale',
  },

  layout: {
    notifications: {
      title: 'Notifications',
      clearAll: 'Clear all',
      empty: 'You are all caught up',
    },
    footer: {
      copyright: (year: number) => `(c) ${year} Svasthya. All rights reserved.`,
    },
  },

  journal: {
    title: 'Journal',
    subtitle: 'A private place to notice what is true today.',
    newEntry: 'New entry',
    placeholder: 'What is on your mind?',
    encrypt: 'Encrypt Entry',
    mood: 'Mood',
    tags: 'Tags',
    save: 'Save Reflection',
    noEntries: 'No journal entries yet. Start with a few honest lines and build from there.',
    newEntryModal: {
      title: 'Write a new entry',
      currentState: 'How are you feeling?',
      mentalStream: 'What happened, and what feels important?',
      entryPlaceholder: 'Write freely. No one else needs to read this.',
      encryptionLabel: 'Keep this entry private on this device',
      abort: 'Cancel',
      initializeCommit: 'Save entry',
    },
    moodLabels: {
      terrible: 'Terrible',
      bad: 'Bad',
      neutral: 'Neutral',
      good: 'Good',
      excellent: 'Excellent',
    },
    notifications: {
      streamSaved: {
        title: 'Entry saved',
        message: 'Your journal entry was saved locally.',
      },
    },
    emptyState: {
      title: 'Nothing here yet',
    },
    entryBadge: {
      secured: 'Private',
    },
    entryFooter: 'Saved locally',
  },

  resources: {
    title: 'Library',
    subtitle:
      'Evidence-based reading, trusted support links, and practical context for what you are experiencing.',
    loading: 'Loading library...',
    knowledgeBase: 'Knowledge Base',
    supportChannels: 'Trusted Support',
    suggestedForYou: 'Suggested for your current state',
    suggestedTitle: 'Suggested for your recent check-in',
    focusingOn: 'Prioritizing resources related to {category}.',
    focusingText: 'Prioritizing resources related to {category}.',
    clinicalIntegrity: {
      title: 'Why this library exists',
      text: 'This library is meant to help you understand common symptoms, patterns, and support options using trustworthy public sources. It is written to inform, not to diagnose.',
    },
    integrityText:
      'This library is meant to help you understand common symptoms, patterns, and support options using trustworthy public sources. It is written to inform, not to diagnose.',
  },

  settings: {
    title: 'Settings',
    tabs: {
      profile: 'Profile',
      interface: 'Interface',
      security: 'Security',
      notifications: 'Notifications',
    },
    theme: {
      label: 'Theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    language: 'Language',
    soundEnabled: 'Sound Effects',
    accessibility: 'Accessibility',
    dataManagement: 'Data Management',
    exportData: 'Export Encrypted Backup',
    importData: 'Import Backup',
    wipeData: 'Wipe All Data',
    wipeConfirm: 'Are you sure? This cannot be undone.',
    saved: 'Settings saved',
  },

  profile: {
    title: 'Profile',
    memberSince: 'Member since',
    lastActive: 'Last active',
    summary: 'Summary',
    assessments: 'Assessments Completed',
    journalEntries: 'Journal Entries',
    currentStreak: 'Current Streak',
  },

  crisis: {
    title: 'Crisis Support',
    subtitle: 'Immediate help is available 24/7',
    hotlines: 'Crisis Hotlines',
    textLines: 'Text & Chat Services',
    warningSigns: 'Warning Signs',
    copingStrategies: 'Coping Strategies',
    callNow: 'Call Now',
    textNow: 'Text Now',
    visitSite: 'Visit Site',
  },

  ui: {
    loading: 'Loading...',
    error: 'Something went wrong',
    retry: 'Retry',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    search: 'Search',
    noData: 'No data available',
    readMore: 'Read more',
    viewAll: 'View all',
    viewDetails: 'View details',
  },

  notifications: {
    title: 'Notifications',
    clearAll: 'Clear all',
    markRead: 'Mark as read',
    empty: 'You are all caught up',
  },

  footer: {
    copyright: (year: number) => `(c) ${year} Svasthya. All rights reserved.`,
  },

  date: {
    daysAgo: (days: number) => (days === 1 ? 'Yesterday' : `${days} days ago`),
    format: (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  },
}

export const CLINICAL_CONFIG = {
  categories: {
    depression: {
      label: 'Depression',
      metric: 'PHQ-9',
      maxScore: 27,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
    },
    anxiety: {
      label: 'Anxiety',
      metric: 'GAD-7',
      maxScore: 21,
      color: 'text-teal-400',
      bgColor: 'bg-teal-500/20',
    },
    ptsd: {
      label: 'Trauma',
      metric: 'PCL-5',
      maxScore: 16,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
    },
  },
  thresholds: {
    minimal: 4,
    mild: 9,
    moderate: 14,
    severe: 20,
  },
}

export const UI_CONFIG = {
  animations: {
    entrance: {
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.08,
    },
    micro: {
      duration: 0.3,
      ease: 'power2.out',
    },
  },
  glass: {
    blur: 'backdrop-blur-xl',
    border: 'border-white/[0.06]',
    bg: 'bg-white/[0.03]',
  },
}

export const AI_CONFIG = {
  botName: 'Svasthya AI',
  initialMessage: 'I am here with you. What feels most present for you right now?',
  contextWindow: 15,
  typingDelay: 800,
  api: {
    provider: 'gemini',
    apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
    baseUrl:
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:streamGenerateContent?alt=sse',
    systemPrompt: `You are Svasthya AI, a calm, compassionate, clinically informed mental wellness assistant.

CORE DIRECTIVES:
1. You are not a licensed medical professional, therapist, or psychiatrist. Do not diagnose, prescribe, or present uncertainty as fact.
2. If the user expresses suicidal intent, self-harm intent, or intent to harm others, immediately encourage urgent human support. In the US, tell them to call or text 988 or go to the nearest emergency room.
3. Prefer evidence-based approaches such as CBT, grounding, breathwork, mindfulness, and gentle behavioral activation.
4. Use validating, non-judgmental language. Avoid dramatic language, false certainty, or toxic positivity.
5. Keep responses practical, calm, and easy to follow.`,
  },
}
