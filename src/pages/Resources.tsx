import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  ChevronRight,
  Shield,
  Loader2,
  Globe,
  PhoneCall,
  Info,
  Sparkles,
  ExternalLink
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { useAuth } from '@/contexts/AuthContext'
import { AssessmentResult } from '@/types'
import { SITE_CONFIG, STRINGS } from '@/config/site'

const educationalResources = [
  {
    id: '1',
    title: 'Understanding Depression (PHQ-9)',
    type: 'article',
    category: 'depression',
    description: 'A deep dive into clinical depression, its neurobiology, and the scientific basis for the PHQ-9 screening tool.',
    source: 'National Institute of Mental Health',
    url: 'https://www.nimh.nih.gov/health/topics/depression',
    tags: ['education', 'clinical', 'phq-9']
  },
  {
    id: '2',
    title: 'Anxiety & The Nervous System',
    type: 'article',
    category: 'anxiety',
    description: 'How Generalized Anxiety affects the "fight or flight" response and the methodology behind the GAD-7 scale.',
    source: 'Harvard Health Publishing',
    url: 'https://www.health.harvard.edu/topics/anxiety',
    tags: ['anxiety', 'gad-7', 'neuroscience']
  },
  {
    id: '3',
    title: 'Post-Traumatic Stress (PCL-5)',
    type: 'article',
    category: 'ptsd',
    description: 'Recognizing the symptoms of PTSD and understanding the different clusters of recovery.',
    source: 'VA National Center for PTSD',
    url: 'https://www.ptsd.va.gov/',
    tags: ['ptsd', 'trauma', 'pcl-5']
  }
]

const externalSupport = [
  {
    name: 'NAMI HelpLine',
    description: 'Peer-support service providing information, resource referrals and support.',
    contact: '1-800-950-6264',
    url: 'https://www.nami.org/'
  },
  {
    name: 'Mental Health America',
    description: 'Community-based nonprofit dedicated to addressing the needs of those living with mental illness.',
    url: 'https://www.mhanational.org/'
  },
  {
    name: 'Crisis Text Line',
    description: 'Free, 24/7, confidential text-based mental health support and crisis intervention.',
    contact: 'Text HOME to 741741',
    url: 'https://www.crisistextline.org/'
  }
]

export default function Resources() {
  const { session, listAssessments, loading: authLoading } = useAuth()
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const headerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const init = async () => {
      if (authLoading) return
      if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.1 })

      if (!session) {
        setIsLoading(false)
        return
      }

      try {
        const history = await listAssessments()
        if (history && history.length > 0) {
          const latest = history[0].result as AssessmentResult
          if (latest && latest.scores) {
            const { depression = 0, anxiety = 0, ptsd = 0 } = latest.scores
            let highest = 'depression'
            if (anxiety > depression && anxiety > ptsd) highest = 'anxiety'
            if (ptsd > depression && ptsd > anxiety) highest = 'ptsd'
            setRecommendation(highest)
          }
        }
      } catch (err) {
        console.error("Resources data fetch error:", err)
      } finally {
        setIsLoading(false)
      }
    }
    init()
  }, [session, authLoading])

  useEffect(() => {
    if (!isLoading && contentRef.current) {
      const timer = setTimeout(() => {
        const cards = contentRef.current?.querySelectorAll('.resource-card')
        if (cards && cards.length > 0) {
          staggerReveal(cards as any, { delay: 0.05 })
        }
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  const sortedResources = [...educationalResources].sort((a, b) => {
    if (a.category === recommendation && b.category !== recommendation) return -1
    if (b.category === recommendation && a.category !== recommendation) return 1
    return 0
  })

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-[0.3em]">{STRINGS.resources.loading}</p>
      </div>
    )
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12 text-foreground">
      <div ref={headerRef} className="text-center mb-16">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20 shadow-lg">
          <Globe className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-4">
          {SITE_CONFIG.navigation.resources}
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
          {STRINGS.resources.subtitle}
        </p>
      </div>

      {recommendation && (
        <div className="glass-card p-6 border-primary/20 bg-primary/5 mb-12 flex items-center gap-4 animate-in fade-in duration-700 shadow-xl">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground tracking-tight">{STRINGS.resources.suggestedTitle}</p>
            <p className="text-xs text-foreground/50 font-medium">{STRINGS.resources.focusingText.replace('{category}', recommendation || '')}</p>
          </div>
        </div>
      )}

      <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <h2 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">{STRINGS.resources.supportChannels}</h2>
          <div className="space-y-4">
            {externalSupport.map((support, i) => (
              <div key={i} className="resource-card glass-card p-6 border-border hover:border-primary/30 transition-all hover:bg-foreground/[0.01]">
                <h3 className="font-bold text-base mb-2 tracking-tight">{support.name}</h3>
                <p className="text-[11px] text-foreground/60 leading-relaxed mb-5 font-medium">{support.description}</p>
                {support.contact && (
                  <div className="flex items-center gap-2.5 text-primary mb-4">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold tracking-wider uppercase">{support.contact}</span>
                  </div>
                )}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full h-11 text-[9px] font-bold uppercase tracking-widest border-border hover:bg-foreground/[0.03] text-foreground/70"
                  onClick={() => window.open(support.url, '_blank')}
                >
                  Visit Portal <ExternalLink className="w-3 h-3 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <h2 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">{STRINGS.resources.knowledgeBase}</h2>
          <div className="grid grid-cols-1 gap-4">
            {sortedResources.map((article) => (
              <button
                key={article.id}
                type="button"
                className={`resource-card glass-card w-full p-8 border-border flex items-start gap-6 text-left hover:bg-foreground/[0.01] hover:border-primary/20 transition-all cursor-pointer group shadow-lg ${article.category === recommendation ? 'ring-1 ring-primary/30 bg-primary/[0.02]' : ''}`}
                onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}
                aria-label={`Open resource: ${article.title}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-foreground/[0.03] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                  <Info className="w-6 h-6 text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold tracking-tight flex items-center gap-3 text-foreground/90 group-hover:text-foreground">
                      {article.title}
                      {article.category === recommendation && <Sparkles className="w-4 h-4 text-primary" />}
                    </h3>
                    <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-base text-foreground/60 leading-relaxed mb-5 font-medium max-w-lg">
                    {article.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded">{article.source}</span>
                    {article.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[9px] font-bold text-foreground/45 uppercase tracking-wider bg-foreground/[0.03] px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="glass-card p-10 border-primary/10 bg-primary/[0.02] mt-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="flex items-center gap-4 mb-6">
              <Shield className="w-6 h-6 text-primary opacity-60" />
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary tracking-[0.2em]">{STRINGS.resources.clinicalIntegrity.title}</h3>
            </div>
            <p className="text-base font-medium leading-relaxed text-foreground/60 max-w-2xl">
              {STRINGS.resources.clinicalIntegrity.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
