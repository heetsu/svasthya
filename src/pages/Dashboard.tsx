import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  PenSquare,
  Flame,
  ChevronRight,
  MessageCircle,
  Award,
  Activity,
  Sparkles,
  TrendingUp,
  Target,
  Calendar,
  Shield,
  Globe,
  Brain,
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { useAuth } from '@/contexts/AuthContext'
import { formatRelativeTime } from '@/lib/utils'
import { SITE_CONFIG, STRINGS } from '@/config/site'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function Dashboard() {
  const { session, listAssessments, listJournals } = useAuth()
  const statsRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<HTMLDivElement>(null)
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [moodData, setMoodData] = useState<any[]>([])
  const [stats, setStats] = useState({
    streak: '0',
    mood: '0.0',
    entries: '0',
  })

  useEffect(() => {
    if (statsRef.current) {
      const statItems = statsRef.current.querySelectorAll('.stat-item')
      staggerReveal(statItems as any, { delay: 0.1 })
    }
    if (chartRef.current) {
      animateIn(chartRef.current, 'fade', { delay: 0.4 })
    }

    const loadData = async () => {
      if (!session) return

      const [journals, assessments] = await Promise.all([listJournals(), listAssessments()])

      const chartPoints = journals
        .slice(0, 7)
        .reverse()
        .map((journal) => ({
          date: new Date(journal.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          mood: journal.mood_rating,
        }))

      setMoodData(chartPoints)

      const avgMood =
        journals.length > 0
          ? (journals.reduce((acc, curr) => acc + (curr.mood_rating || 0), 0) / journals.length).toFixed(1)
          : '0.0'

      setStats({
        streak: journals.length > 0 ? '14' : '0',
        mood: avgMood,
        entries: journals.length.toString(),
      })

      const combined = [
        ...journals.map((journal) => ({ ...journal, type: 'journal', sortTime: new Date(journal.timestamp) })),
        ...assessments.map((assessment) => ({ ...assessment, type: 'assessment', sortTime: new Date(assessment.timestamp) })),
      ]
        .sort((a, b) => b.sortTime.getTime() - a.sortTime.getTime())
        .slice(0, 3)

      setRecentActivity(combined)
    }

    loadData()
  }, [session, listJournals, listAssessments])

  const quickActions = [
    { label: SITE_CONFIG.navigation.chat, icon: MessageCircle, href: '/chat' },
    { label: SITE_CONFIG.navigation.journal, icon: PenSquare, href: '/journal' },
    { label: SITE_CONFIG.navigation.assessment, icon: Brain, href: '/assessment' },
    { label: SITE_CONFIG.navigation.resources, icon: Globe, href: '/resources' },
  ]

  const chartColor = 'rgb(var(--chart-color))'

  return (
    <div className="min-h-full pb-20 px-6 max-w-6xl mx-auto pt-8 text-foreground">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="gsap-reveal">
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight">
            {STRINGS.dashboard.greeting(session?.name || 'User')}
          </h1>
          <p className="text-foreground/45 font-medium mt-3 uppercase tracking-[0.2em] text-[10px]">
            Status: <span className="text-primary font-bold">{STRINGS.dashboard.ecosystemStatus}</span> /{' '}
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="flex items-center gap-3 gsap-reveal">
          <Button variant="ghost" className="btn-action border-border">
            <Calendar className="w-3.5 h-3.5 mr-2 opacity-50" />
            <span>{STRINGS.dashboard.weeklyLog}</span>
          </Button>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center relative shadow-lg">
            <Award className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
        <div ref={statsRef} className="lg:col-span-4 space-y-4">
          {[
            { label: STRINGS.dashboard.stats.streak.label, val: stats.streak, unit: STRINGS.dashboard.stats.streak.unit, icon: Flame, color: 'text-primary' },
            { label: STRINGS.dashboard.stats.mood.label, val: stats.mood, unit: STRINGS.dashboard.stats.mood.unit, icon: TrendingUp, color: 'text-secondary' },
            { label: STRINGS.dashboard.stats.entries.label, val: stats.entries, unit: STRINGS.dashboard.stats.entries.unit, icon: PenSquare, color: 'text-accent' },
          ].map((item, i) => (
            <div key={i} className="stat-item glass-card flex flex-col justify-between h-[124px] hover:border-primary/30 transition-all duration-500 group">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-foreground/30 uppercase tracking-[0.3em] group-hover:text-primary transition-colors">{item.label}</span>
                <item.icon className={`w-4 h-4 ${item.color} opacity-60`} />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-heading font-bold">{item.val}</span>
                <span className="text-[10px] font-bold text-foreground/20 mb-1.5 uppercase tracking-widest">{item.unit}</span>
              </div>
            </div>
          ))}
        </div>

        <div ref={chartRef} className="lg:col-span-8 glass-card flex flex-col hover:border-primary/20 transition-all duration-500">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-foreground/40">{STRINGS.dashboard.chart.title}</h3>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1">{STRINGS.dashboard.chart.subtitle}</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[8px] font-bold text-primary uppercase tracking-widest">{STRINGS.dashboard.chart.activePulse}</span>
            </div>
          </div>

          <div className="flex-1 min-h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodData}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'currentColor', fontSize: 9, fontWeight: 700, opacity: 0.2 }}
                  dy={10}
                />
                <YAxis domain={[0, 10]} hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(var(--surface), 0.92)',
                    border: '1px solid rgba(var(--foreground), 0.1)',
                    borderRadius: '16px',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    backdropFilter: 'blur(10px)',
                    color: 'rgb(var(--foreground))',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="mood"
                  stroke={chartColor}
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorMood)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-6 ml-1">{STRINGS.dashboard.sections.protocols}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickActions.map((action, i) => (
                <Link key={i} to={action.href} className="group">
                  <div className="glass-card flex flex-col items-center justify-center gap-4 text-center p-6 h-full hover:bg-primary/[0.03] hover:border-primary/30 transition-all duration-500 relative overflow-hidden active:scale-95">
                    <div className="w-12 h-12 rounded-2xl bg-foreground/[0.03] flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner">
                      <action.icon className="w-6 h-6 text-foreground/40 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-foreground/40 group-hover:text-foreground transition-colors">{action.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between ml-1 mb-6">
              <h2 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em]">{STRINGS.dashboard.sections.temporalStream}</h2>
              <Button variant="ghost" size="sm" className="text-[8px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-primary transition-all">
                {STRINGS.dashboard.actions.accessAll} <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </div>

            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="glass-card flex items-center gap-6 p-6 hover:bg-foreground/[0.01] hover:border-primary/20 transition-all duration-500 group cursor-pointer relative overflow-hidden">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/[0.03] border border-border flex items-center justify-center transition-colors group-hover:border-primary/30 shadow-inner">
                    {item.type === 'journal' ? <PenSquare className="w-5 h-5 text-primary opacity-60" /> : <Activity className="w-5 h-5 text-secondary opacity-60" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold tracking-tight text-foreground/80 group-hover:text-foreground transition-colors">
                      {item.type === 'journal' ? STRINGS.dashboard.activity.journal : STRINGS.dashboard.activity.assessment(item.result?.overallSeverity || '')}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <p className="text-[9px] text-foreground/30 font-bold uppercase tracking-widest">{formatRelativeTime(item.timestamp)}</p>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <p className="text-[9px] text-foreground/20 font-bold uppercase tracking-widest">{STRINGS.dashboard.activity.vaultRecord}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-foreground/10 group-hover:text-primary transition-all group-hover:translate-x-1" />
                </div>
              ))}

              {recentActivity.length === 0 && (
                <div className="text-center py-20 glass-card border-dashed border-border opacity-40">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em]">{STRINGS.dashboard.actions.initialize}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-6 ml-1">{STRINGS.dashboard.sections.synthesis}</h2>
            <div className="glass-card bg-primary/[0.03] border-primary/10 relative overflow-hidden group p-8">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] rounded-full group-hover:scale-150 transition-transform" style={{ transitionDuration: '2000ms' }} />
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{STRINGS.dashboard.insight.title}</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-foreground/60 mb-8">{STRINGS.dashboard.insight.message}</p>
              <Button className="w-full h-12 rounded-2xl font-bold uppercase tracking-widest text-[9px] bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all border-none">
                {STRINGS.dashboard.actions.initialize}
              </Button>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-8">{STRINGS.dashboard.sections.recalibration}</h2>
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Target className="w-4 h-4 text-primary opacity-60" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">{STRINGS.dashboard.recalibration.title}</span>
                </div>
                <span className="text-[10px] font-bold text-primary tracking-widest">{STRINGS.dashboard.recalibration.progress}</span>
              </div>
              <div className="w-full h-1 bg-foreground/[0.05] rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[65%] rounded-full shadow-[0_0_15px_rgba(var(--primary),0.4)]" />
              </div>
              <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-[0.3em] text-center">{STRINGS.dashboard.recalibration.cycles}</p>
            </div>
          </div>

          <div className="p-8 border border-border bg-foreground/[0.01] rounded-[2rem] flex items-center gap-5 transition-all hover:bg-foreground/[0.02]">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shadow-inner">
              <Shield className="w-6 h-6 text-primary opacity-60" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-foreground/80 uppercase tracking-widest">{STRINGS.dashboard.vaultStatus.title}</p>
              <p className="text-[9px] text-foreground/20 font-bold uppercase tracking-widest mt-1">{STRINGS.dashboard.vaultStatus.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
