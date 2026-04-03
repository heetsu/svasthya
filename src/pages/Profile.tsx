import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  User, 
  Brain, 
  TrendingUp, 
  Activity, 
  Award,
  Shield,
  Clock,
  FileText,
  BarChart3
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { useAuth } from '@/contexts/AuthContext'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { useNavigate } from 'react-router-dom'
import { CLINICAL_CONFIG, UI_CONFIG } from '@/config/site'

export default function Profile() {
  const { session, listAssessments, listJournals } = useAuth()
  const navigate = useNavigate()
  const [assessments, setAssessments] = useState<any[]>([])
  const [journals, setJournals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  const headerRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const historyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadData = async () => {
      if (!session) return
      setLoading(true)
      try {
        const [aData, jData] = await Promise.all([
          listAssessments(),
          listJournals()
        ])
        setAssessments(aData)
        setJournals(jData)
      } catch (err) {
        console.error('Error loading profile data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [session, listAssessments, listJournals])

  useEffect(() => {
    if (!loading) {
      if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.1 })
      
      if (statsRef.current) {
        const items = statsRef.current.querySelectorAll('.pulse-card')
        staggerReveal(items as any, { 
          delay: 0.2,
          duration: UI_CONFIG.animations.entrance.duration 
        })
      }
      
      if (historyRef.current) animateIn(historyRef.current, 'slide-up', { delay: 0.4 })
    }
  }, [loading])

  const latestAssessment = assessments[0]?.result
  const scores = latestAssessment?.scores || { depression: 0, anxiety: 0, ptsd: 0 }
  
  const mentalStats = [
    { 
      ...CLINICAL_CONFIG.categories.depression,
      value: scores.depression,
      severity: scores.depression <= 4 ? 'Minimal' : scores.depression <= 9 ? 'Mild' : 'Moderate+'
    },
    { 
      ...CLINICAL_CONFIG.categories.anxiety,
      value: scores.anxiety,
      severity: scores.anxiety <= 4 ? 'Minimal' : scores.anxiety <= 9 ? 'Mild' : 'Moderate+'
    },
    { 
      ...CLINICAL_CONFIG.categories.ptsd,
      value: scores.ptsd,
      severity: scores.ptsd <= 4 ? 'Minimal' : scores.ptsd <= 8 ? 'Mild' : 'Moderate+'
    }
  ]

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-foreground">
        <div className="text-center">
          <Shield className="w-12 h-12 text-primary mx-auto mb-4 opacity-20" />
          <h2 className="text-xl font-bold mb-4">Please Sign In to view your profile</h2>
          <Button onClick={() => navigate('/auth')} className="bg-primary text-primary-foreground border-none">Sign In</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12 text-foreground">
      <div ref={headerRef} className="flex flex-col md:flex-row items-center gap-8 mb-16">
        <div className="w-24 h-24 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center relative shadow-2xl shadow-primary/10">
          <User className="w-12 h-12 text-primary" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-secondary flex items-center justify-center border-4 border-background">
            <Award className="w-4 h-4 text-secondary-foreground" />
          </div>
        </div>
        <div className="text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
            <h1 className="text-4xl font-heading font-bold tracking-tight">{session.name}</h1>
            <span className="px-3 py-1 rounded-full bg-foreground/[0.04] border border-border text-[10px] font-bold text-foreground/40 uppercase tracking-widest self-center">
              Active Session
            </span>
          </div>
          <p className="text-foreground/50 font-medium mb-4">{session.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary">
              <Clock className="w-3.5 h-3.5" /> Established 2024
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-secondary">
              <Shield className="w-3.5 h-3.5" /> Local ID Secured
            </div>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] mb-6 ml-1">Mental Health Pulse</h2>
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mentalStats.map((stat, i) => (
            <div key={i} className="pulse-card glass-card p-8 border-border hover:border-primary/20 transition-all group shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/30 group-hover:text-primary transition-colors">{stat.label} ({stat.metric})</span>
                <TrendingUp className={`w-4 h-4 ${stat.color} opacity-50`} />
              </div>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-heading font-bold text-foreground">{stat.value}</span>
                <span className="text-sm font-bold text-foreground/20 mb-1.5">/ {stat.maxScore}</span>
              </div>
              <div className="w-full h-1 bg-foreground/[0.04] rounded-full overflow-hidden mb-4">
                <div 
                  className={`h-full bg-current ${stat.color} transition-all duration-1000 shadow-[0_0_10px_currentColor]`}
                  style={{ width: `${(stat.value / stat.maxScore) * 100}%` }}
                />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${stat.color}`}>{stat.severity} Severity</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between ml-1">
            <h2 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Assessment History</h2>
            <div className="flex items-center gap-2 text-[9px] font-bold text-foreground/20 uppercase tracking-widest">
              <Activity className="w-3 h-3" /> {assessments.length} Total
            </div>
          </div>
          
          <div ref={historyRef} className="space-y-4">
            {assessments.map((a, i) => (
              <div key={i} className="glass-card p-6 border-border hover:bg-foreground/[0.01] hover:border-primary/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-foreground/[0.03] flex items-center justify-center shadow-inner">
                      <Brain className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight capitalize text-foreground/80">
                        {a.result?.overallSeverity} Screening
                      </h4>
                      <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">
                        {formatDate(a.timestamp)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-secondary">{a.result?.crisisLevel !== 'none' ? 'Crisis Detected' : 'Stable'}</span>
                    <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">{formatRelativeTime(a.timestamp)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                  <div className="text-center">
                    <p className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest mb-1">Dep</p>
                    <p className="text-xs font-bold">{a.result?.scores?.depression}</p>
                  </div>
                  <div className="text-center border-x border-border">
                    <p className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest mb-1">Anx</p>
                    <p className="text-xs font-bold">{a.result?.scores?.anxiety}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest mb-1">Trauma</p>
                    <p className="text-xs font-bold">{a.result?.scores?.ptsd}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {assessments.length === 0 && (
              <div className="text-center py-20 glass-card border-dashed border-border opacity-40">
                <Activity className="w-12 h-12 text-foreground/10 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-foreground/40 mb-2">No assessment history</h3>
                <Button variant="ghost" onClick={() => navigate('/assessment')} className="text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/5">
                  Start your first screening
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] mb-6 ml-1">Activity Summary</h2>
            <div className="glass-card p-8 border-border space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-bold text-foreground/60 uppercase tracking-widest">Journals</span>
                </div>
                <span className="text-lg font-bold">{journals.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold text-foreground/60 uppercase tracking-widest">Assessments</span>
                </div>
                <span className="text-lg font-bold">{assessments.length}</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-4 h-4 text-secondary opacity-60" />
                  <span className="text-xs font-bold text-foreground/60 uppercase tracking-widest">Avg Mood</span>
                </div>
                <span className="text-lg font-bold">
                  {(journals.reduce((acc, curr) => acc + (curr.mood_rating || 0), 0) / (journals.length || 1)).toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 border-primary/10 bg-primary/[0.02] shadow-lg">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-primary">Proactive Note</h3>
            <p className="text-xs font-medium leading-relaxed text-foreground/50 italic">
              "Your consistent tracking provides the foundation for resilient growth. Every entry is a step toward deeper self-understanding."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
