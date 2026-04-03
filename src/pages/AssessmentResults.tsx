import { useEffect, useRef } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { 
  Brain, 
  AlertTriangle, 
  ChevronRight,
  Shield,
  Activity
} from 'lucide-react'
import { animateIn } from '@/lib/gsap'
import { AssessmentResult } from '@/types'
import { STRINGS } from '@/config/site'

export default function AssessmentResults() {
  const location = useLocation()
  const result = location.state?.result as AssessmentResult
  const headerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const revertHeader = animateIn(headerRef.current, 'slide-up', { delay: 0.1 })
    const revertContent = animateIn(contentRef.current, 'slide-up', { delay: 0.3 })
    return () => {
      if (revertHeader) revertHeader()
      if (revertContent) revertContent()
    }
  }, [])

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-6 tracking-tight">{STRINGS.assessmentResults.emptyTitle}</h1>
          <Button asChild className="rounded-xl font-bold px-8 h-12 bg-primary text-primary-foreground border-none">
            <Link to="/assessment">{STRINGS.assessmentResults.startButton}</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12 text-foreground">
      <div ref={headerRef} className="text-center mb-16">
        <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-primary/20">
          <Brain className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-5xl font-heading font-bold tracking-tighter mb-4 text-foreground">{STRINGS.assessmentResults.title}</h1>
        <p className="text-foreground/50 text-lg max-w-2xl mx-auto font-medium leading-relaxed">{STRINGS.assessmentResults.subtitle}</p>
      </div>

      {result.crisisLevel !== 'none' && (
        <div className="glass-card p-10 border-red-500/20 bg-red-500/5 mb-16 relative overflow-hidden shadow-2xl animate-in scale-in duration-700">
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 blur-[80px] rounded-full" />
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <h2 className="text-2xl font-bold uppercase tracking-widest text-red-500">{STRINGS.assessmentResults.crisis.title}</h2>
          </div>
          <p className="text-foreground/70 mb-10 font-medium leading-relaxed max-w-2xl text-lg">{STRINGS.assessmentResults.crisis.message}</p>
          <Button variant="destructive" asChild className="h-16 px-12 rounded-2xl font-bold shadow-xl shadow-red-500/20 text-lg transition-transform hover:scale-105 border-none">
            <Link to="/crisis-support">{STRINGS.assessmentResults.crisis.button}</Link>
          </Button>
        </div>
      )}

      <div ref={contentRef} className="space-y-16">
        <div className="glass-card p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/[0.02] -z-10" />
          <h2 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-8">{STRINGS.assessmentResults.severityTitle}</h2>
          <div className="inline-flex items-center gap-4 px-10 py-5 rounded-[2.5rem] bg-foreground/[0.02] border border-border mb-8 shadow-inner">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-3xl font-heading font-bold tracking-tighter uppercase text-foreground">{result.overallSeverity}</span>
          </div>
          <p className="text-base text-foreground/40 max-w-xl mx-auto font-medium leading-relaxed uppercase tracking-widest text-[10px]">{STRINGS.assessmentResults.integratedMetric}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(result.scores).map(([cat, score]) => (
            <div key={cat} className="glass-card p-10 hover:border-primary/20 transition-all duration-500 group shadow-lg">
              <h3 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.3em] mb-6">{cat}</h3>
              <div className="text-5xl font-heading font-bold mb-6 tracking-tighter text-foreground/80 group-hover:text-primary transition-colors">{score}.0</div>
              <div className="w-full h-1 bg-foreground/[0.05] rounded-full overflow-hidden mb-6">
                <div 
                  className="h-full bg-primary rounded-full transition-all shadow-[0_0_10px_rgba(var(--primary),0.5)]"
                  style={{ transitionDuration: '1500ms', width: `${(score / (cat === 'depression' ? 27 : cat === 'anxiety' ? 21 : 16)) * 100}%` }}
                />
              </div>
              <span className="text-[9px] font-bold text-primary uppercase tracking-[0.2em] opacity-40">{STRINGS.assessmentResults.clinicalMetric}</span>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <h3 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] ml-1">{STRINGS.assessmentResults.recommendationsTitle}</h3>
          <div className="grid grid-cols-1 gap-6">
            {result.recommendations.map((rec, i) => (
              <div key={i} className="glass-card p-10 flex flex-col md:flex-row md:items-center justify-between gap-10 group hover:bg-foreground/[0.01] transition-all duration-500 shadow-xl border-border">
                <div className="max-w-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${rec.priority === 'urgent' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-primary/10 text-primary border border-primary/20'}`}>{rec.priority}</span>
                    <h4 className="text-2xl font-bold tracking-tight text-foreground/80 group-hover:text-foreground transition-colors">{rec.title}</h4>
                  </div>
                  <p className="text-base text-foreground/40 leading-relaxed font-medium">{rec.description}</p>
                </div>
                {rec.actionUrl && (
                  <Button asChild variant="outline" className="rounded-2xl h-14 px-10 font-bold border-border hover:bg-foreground/[0.03] transition-all group-hover:border-primary/30 text-foreground/70">
                    <Link to={rec.actionUrl} className="flex items-center gap-3">{STRINGS.assessmentResults.initialize} <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></Link>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-12 border-primary/10 bg-primary/[0.01] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          <div className="flex items-center gap-4 mb-6">
            <Shield className="w-6 h-6 text-secondary" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-secondary tracking-[0.3em]">{STRINGS.assessmentResults.integrityTitle}</h3>
          </div>
          <p className="text-base font-medium leading-relaxed text-foreground/50 max-w-3xl">{STRINGS.assessmentResults.integrityText}</p>
        </div>
      </div>
    </div>
  )
}
