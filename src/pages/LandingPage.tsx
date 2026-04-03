import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Brain,
  Shield,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Lock,
  Sparkles,
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { SITE_CONFIG, STRINGS } from '@/config/site'

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (heroRef.current) staggerReveal(heroRef.current.children as any, { delay: 0.18 })
    if (featuresRef.current) {
      const cards = featuresRef.current.querySelectorAll('.feature-card')
      staggerReveal(cards as any, {
        delay: 0.08,
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 90%',
        },
      })
    }
    if (ctaRef.current) {
      animateIn(ctaRef.current, 'scale', {
        scrollTrigger: { trigger: ctaRef.current, start: 'top 88%' },
      })
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background transition-colors duration-700">
      <div className="bg-mesh opacity-40" />

      <section className="relative pt-10 pb-20 md:pt-18 md:pb-28 px-6">
        <div ref={heroRef} className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/8 border border-primary/15 text-primary text-[10px] font-bold uppercase tracking-[0.34em] mb-10 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{STRINGS.landing.versionBadge}</span>
          </div>

          <h1 className="text-5xl md:text-[5.75rem] font-heading font-bold tracking-tight mb-8 leading-[0.96] text-foreground max-w-5xl mx-auto">
            {STRINGS.landing.heroTitle}
          </h1>

          <p className="text-lg md:text-[1.45rem] text-foreground/60 mb-14 max-w-3xl mx-auto leading-relaxed font-medium tracking-tight">
            {STRINGS.landing.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button
              size="lg"
              className="w-full sm:w-auto h-16 px-12 rounded-[1.5rem] text-xs font-bold uppercase tracking-widest shadow-2xl shadow-primary/20 hover:scale-[1.05] active:scale-[0.98] transition-all bg-primary text-primary-foreground border-none"
              onClick={() => navigate('/auth', { state: { mode: 'signup' } })}
            >
              {STRINGS.landing.openVault}
              <ArrowRight className="w-4 h-4 ml-3" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-16 px-12 rounded-[1.5rem] text-xs font-bold uppercase tracking-widest border-border bg-foreground/[0.02] hover:bg-foreground/[0.05] transition-all text-foreground/60"
              onClick={() => navigate('/auth', { state: { mode: 'login' } })}
            >
              {STRINGS.landing.resumeStream}
            </Button>
          </div>

          <div className="mt-16 mx-auto flex flex-wrap justify-center gap-4 max-w-4xl">
            <div className="glass-card px-5 py-4 text-left w-auto inline-flex">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase text-primary">
                <ShieldCheck className="w-4 h-4" /> {STRINGS.landing.badges.hipaa}
              </div>
            </div>
            <div className="glass-card px-5 py-4 text-left w-auto inline-flex">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase text-secondary">
                <CheckCircle2 className="w-4 h-4" /> {STRINGS.landing.badges.clinical}
              </div>
            </div>
            <div className="glass-card px-5 py-4 text-left w-auto inline-flex">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase text-foreground/70">
                <Lock className="w-4 h-4" /> {STRINGS.landing.badges.aes}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-10">
            <div className="max-w-3xl">
              <h2 className="text-[10px] font-bold text-primary uppercase tracking-[0.5em] mb-6">{STRINGS.landing.ourProtocol}</h2>
              <h3 className="text-4xl md:text-6xl font-heading font-bold leading-[1.02] tracking-tight text-foreground">
                {STRINGS.landing.featureTitle}
              </h3>
            </div>
            <p className="text-foreground/48 max-w-md text-sm leading-relaxed font-medium">
              {STRINGS.landing.featureDesc}
            </p>
          </div>

          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: STRINGS.landing.featureCards[0].title, desc: STRINGS.landing.featureCards[0].desc, icon: Brain, color: 'text-primary' },
              { title: STRINGS.landing.featureCards[1].title, desc: STRINGS.landing.featureCards[1].desc, icon: Shield, color: 'text-secondary' },
              { title: STRINGS.landing.featureCards[2].title, desc: STRINGS.landing.featureCards[2].desc, icon: Zap, color: 'text-accent' },
            ].map((feature, i) => (
              <div key={i} className="feature-card glass-card group hover:border-primary/40 transition-all duration-700 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-foreground/[0.03] border border-border flex items-center justify-center mb-10 shadow-inner group-hover:scale-110 group-hover:rotate-[-5deg] transition-transform duration-500">
                  <feature.icon className={`w-8 h-8 ${feature.color} opacity-85`} />
                </div>
                <h4 className="text-2xl font-bold mb-5 tracking-tight text-foreground/90">{feature.title}</h4>
                <p className="text-foreground/48 leading-relaxed text-base font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-foreground/[0.015]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {STRINGS.landing.metrics.map((metric, i) => (
            <div key={i} className="text-center group gsap-reveal">
              <div className="text-5xl md:text-7xl font-heading font-bold text-primary mb-4 tracking-tight transition-all duration-700 group-hover:scale-105 group-hover:text-secondary">
                {metric.value}
              </div>
              <div className="text-[10px] font-bold text-foreground/25 uppercase tracking-[0.34em]">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-32 px-6">
        <div
          ref={ctaRef}
          className="max-w-5xl mx-auto glass-card p-14 md:p-24 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.28)] border-primary/10"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3" />
          <h2 className="text-4xl md:text-7xl font-heading font-bold mb-10 leading-[0.94] tracking-tight text-foreground">
            {STRINGS.landing.ctaTitle}
          </h2>
          <Button
            size="lg"
            className="h-20 px-16 rounded-[2rem] text-sm font-bold uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.05] transition-transform bg-primary text-primary-foreground"
            onClick={() => navigate('/auth', { state: { mode: 'signup' } })}
          >
            {STRINGS.landing.ctaButton}
          </Button>
          <p className="mt-8 text-foreground/30 text-[10px] font-bold uppercase tracking-[0.42em]">{STRINGS.landing.ctaFooter}</p>
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-4">
              <Brain className="w-7 h-7 text-primary" />
              <span className="font-heading font-bold text-2xl tracking-tight text-foreground">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-[10px] text-foreground/24 font-bold uppercase tracking-[0.34em]">{STRINGS.landing.footer.integrated}</p>
          </div>
          <div className="flex gap-8 md:gap-12 text-[10px] font-bold text-foreground/32 uppercase tracking-[0.28em]">
            <a href="#" className="hover:text-primary transition-colors">{STRINGS.landing.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{STRINGS.landing.footer.framework}</a>
            <a href="#" className="hover:text-primary transition-colors">{STRINGS.landing.footer.security}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
