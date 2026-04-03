import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Search,
  ChevronRight,
  Shield,
  Loader2,
  Zap,
  Wind,
  Brain,
  Sparkles,
  Target
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { useAuth } from '@/contexts/AuthContext'
import { exercises, exerciseCategories } from '@/data/exercises'
import { Exercise, AssessmentResult } from '@/types'
import { STRINGS } from '@/config/site'

export default function Exercises() {
  const { session, listAssessments, loading: authLoading } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [timer, setTimer] = useState<any>(null)
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  
  const headerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (authLoading) return
    const revert = animateIn(headerRef.current, 'slide-up', { delay: 0.1 })
    
    const checkAssessments = async () => {
      if (!session) {
        setIsInitialLoad(false)
        return
      }
      try {
        const history = await listAssessments()
        if (history && history.length > 0) {
          const latest = history[0].result as AssessmentResult
          if (latest && latest.scores) {
            const scores = latest.scores
            if (scores.depression >= 5 && scores.depression >= (scores.anxiety || 0)) setRecommendation('cbt')
            else if (scores.anxiety >= 5) setRecommendation('breathing')
            else if (scores.ptsd >= 4) setRecommendation('mindfulness')
            else setRecommendation('breathing')
          }
        }
      } catch (err) {
        console.error("Error in Exercises checkAssessments:", err)
      } finally {
        setIsInitialLoad(false)
      }
    }
    checkAssessments()
    return () => { if (revert) revert() }
  }, [session, authLoading])

  useEffect(() => {
    if (!isInitialLoad && contentRef.current) {
      const timeout = setTimeout(() => {
        const items = contentRef.current?.querySelectorAll('.tool-card')
        if (items && items.length > 0) {
          staggerReveal(items as any, { delay: 0.05 })
        }
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [selectedCategory, searchQuery, isInitialLoad])

  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory
    const matchesSearch = exercise.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         exercise.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedExercises = [...filteredExercises].sort((a, b) => {
    if (a.category === recommendation && b.category !== recommendation) return -1
    if (b.category === recommendation && a.category !== recommendation) return 1
    return 0
  })

  const startExercise = (exercise: Exercise) => {
    setCurrentExercise(exercise)
    setTimeRemaining(exercise.duration * 60)
    if (timer) clearInterval(timer)
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) { clearInterval(interval); setCurrentExercise(null); return 0; }
        return prev - 1
      })
    }, 1000)
    setTimer(interval)
  }

  const stopExercise = () => {
    if (timer) clearInterval(timer)
    setCurrentExercise(null)
    setTimeRemaining(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (authLoading || isInitialLoad) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.3em]">{STRINGS.exercises.calibrating}</p>
      </div>
    )
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12 text-foreground">
      <div ref={headerRef} className="text-center mb-16">
        <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-secondary/20 shadow-lg">
          <Zap className="w-8 h-8 text-secondary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-4 text-foreground">
          {STRINGS.exercises.title}
        </h1>
        <p className="text-foreground/50 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
          {STRINGS.exercises.subtitle}
        </p>
      </div>

      {currentExercise && (
        <div className="glass-card p-12 border-primary/20 bg-primary/5 mb-12 text-center relative overflow-hidden animate-in fade-in zoom-in duration-500 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <h2 className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-6">{STRINGS.exercises.activeProtocol}</h2>
          <h3 className="text-4xl font-bold mb-6 tracking-tight text-foreground">{currentExercise.title}</h3>
          <div className="text-8xl font-heading font-bold mb-12 tracking-tighter text-foreground tabular-nums">
            {formatTime(timeRemaining)}
          </div>
          <Button size="lg" variant="outline" className="px-12 h-14 rounded-xl font-bold border-border text-foreground/60 uppercase tracking-widest text-[10px] hover:bg-foreground/[0.03]" onClick={stopExercise}>
            {STRINGS.exercises.terminateSession}
          </Button>
        </div>
      )}

      {recommendation && !currentExercise && (
        <div className="glass-card p-6 border-secondary/20 bg-secondary/[0.02] mb-12 flex items-center justify-between shadow-xl animate-in fade-in duration-700">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-inner">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-base font-bold text-foreground tracking-tight">{STRINGS.exercises.personalSuggestion}</p>
              <p className="text-xs text-foreground/40 font-medium">{STRINGS.exercises.prioritizeBased.replace('{category}', recommendation || '')}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setSelectedCategory(recommendation)} className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-secondary/10">
            {STRINGS.exercises.applyFilter} <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      )}

      <div className="mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex flex-wrap gap-2.5 text-foreground">
          <Button 
            variant={selectedCategory === 'all' ? 'secondary' : 'ghost'} 
            size="sm" 
            className={`rounded-xl px-6 h-11 font-bold uppercase tracking-widest text-[9px] border ${selectedCategory === 'all' ? 'border-secondary/40' : 'border-border'}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Tools
          </Button>
          {exerciseCategories.map(cat => (
            <Button 
              key={cat.id}
              variant={selectedCategory === cat.id ? 'secondary' : 'ghost'} 
              size="sm" 
              className={`rounded-xl px-6 h-11 font-bold uppercase tracking-widest text-[9px] border ${selectedCategory === cat.id ? 'border-secondary/40' : 'border-border'}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:w-72 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-hover:text-primary transition-colors" />
          <input 
            type="text"
            placeholder={STRINGS.exercises.searchPlaceholder}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-3 bg-foreground/[0.02] border border-border group-hover:border-primary/20 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-foreground/20 text-foreground"
          />
        </div>
      </div>

      <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {sortedExercises.map((ex) => (
          <div key={ex.id} className={`tool-card glass-card p-10 border-border hover:border-primary/30 transition-all group flex flex-col shadow-lg relative overflow-hidden ${ex.category === recommendation ? 'ring-1 ring-secondary/30 bg-secondary/[0.01]' : ''}`}>
            <div className="flex items-start justify-between mb-8">
              <div className="w-14 h-14 rounded-2xl bg-foreground/[0.03] border border-border flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                {ex.category === 'breathing' && <Wind className="w-7 h-7 text-blue-400" />}
                {ex.category === 'mindfulness' && <Zap className="w-7 h-7 text-teal-400" />}
                {ex.category === 'cbt' && <Brain className="w-7 h-7 text-primary" />}
                {ex.category === 'physical' && <Target className="w-7 h-7 text-orange-400" />}
              </div>
              <div className="text-right text-foreground">
                <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest block mb-1">{ex.duration} MIN</span>
                <span className={`text-[9px] font-bold uppercase tracking-[0.2em] ${ex.difficulty === 'beginner' ? 'text-emerald-500' : 'text-secondary'}`}>{ex.difficulty}</span>
              </div>
            </div>
            
            <h4 className="text-2xl font-bold mb-4 tracking-tight flex items-center gap-3 text-foreground/90 group-hover:text-foreground transition-colors">
              {ex.title}
              {ex.category === recommendation && <Sparkles className="w-4 h-4 text-secondary animate-pulse" />}
            </h4>
            <p className="text-base text-foreground/60 leading-relaxed mb-10 flex-1 font-medium">{ex.description}</p>
            
            <div className="space-y-5 mb-10">
              <h5 className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest tracking-[0.2em]">{STRINGS.exercises.expectedOutcomes}</h5>
              <div className="flex flex-wrap gap-2.5">
                {ex.benefits.map(b => (
                  <span key={b} className="text-[9px] font-bold text-foreground/50 bg-foreground/[0.02] border border-border px-3 py-1.5 rounded-lg uppercase tracking-wider">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <Button 
              className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] bg-primary text-primary-foreground border-none"
              disabled={!!currentExercise}
              onClick={() => startExercise(ex)}
            >
              Start session
            </Button>
          </div>
        ))}
      </div>

      <div className="glass-card p-10 border-primary/10 bg-primary/[0.02] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="flex items-center gap-4 mb-6">
          <Shield className="w-6 h-6 text-secondary" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-secondary tracking-[0.2em]">{STRINGS.exercises.scientificFoundation}</h3>
        </div>
        <p className="text-base font-medium leading-relaxed text-foreground/60 max-w-3xl">
          {STRINGS.exercises.foundationText}
        </p>
      </div>
    </div>
  )
}
