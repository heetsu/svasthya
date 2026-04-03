import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  AlertTriangle, 
  Phone, 
  MessageCircle, 
  Heart, 
  Shield,
  CheckCircle2,
  Download,
} from 'lucide-react'
import { animateIn } from '@/lib/gsap'
import { crisisResources, crisisWarningSigns, safetyPlanningSteps, immediateCopingStrategies } from '@/data/crisisResources'

export default function CrisisSupport() {
  const [showSafetyPlan, setShowSafetyPlan] = useState(false)
  const [safetyPlan, setSafetyPlan] = useState({
    trustedContacts: ['', '', ''],
    safePlaces: ['', ''],
    copingStrategies: ['', '', ''],
    emergencyPlan: ''
  })
  
  const headerRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)
  const safetyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.2 })
    if (resourcesRef.current) animateIn(resourcesRef.current, 'slide-up', { delay: 0.4 })
    if (safetyRef.current) animateIn(safetyRef.current, 'slide-up', { delay: 0.6 })

    const savedPlan = localStorage.getItem('svasthya_safety_plan')
    if (savedPlan) {
      try {
        setSafetyPlan(JSON.parse(savedPlan))
      } catch (error) {
        console.error('Failed to load saved safety plan:', error)
      }
    }
  }, [])

  const updateSafetyPlan = (field: string, index: number, value: string) => {
    setSafetyPlan(prev => ({
      ...prev,
      [field]: Array.isArray(prev[field as keyof typeof prev]) 
        ? (prev[field as keyof typeof prev] as string[]).map((item, i) => i === index ? value : item)
        : value
    }))
  }

  const saveSafetyPlan = () => {
    localStorage.setItem('svasthya_safety_plan', JSON.stringify(safetyPlan))
    setShowSafetyPlan(false)
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12">
      <div ref={headerRef} className="text-center mb-16">
        <div className="w-16 h-16 bg-crisis/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-crisis" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-4">
          Crisis Protocol
        </h1>
        <p className="text-foreground/50 text-lg max-w-2xl mx-auto font-medium">
          If you are in immediate danger, please contact emergency services. Help is available 24/7.
        </p>
      </div>

      {/* Immediate Hotlines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <div className="glass-card p-8 border-crisis/20 bg-crisis/5 flex flex-col items-center text-center">
          <Phone className="w-10 h-10 text-crisis mb-4" />
          <h2 className="text-xl font-bold mb-2 text-foreground">988 Lifeline</h2>
          <p className="text-sm text-foreground/60 mb-6">Immediate, confidential support for suicidal crisis or emotional distress.</p>
          <Button 
            className="w-full h-14 rounded-xl font-bold text-lg" 
            variant="destructive"
            onClick={() => window.open('tel:988', '_self')}
          >
            Call 988 Now
          </Button>
        </div>
        <div className="glass-card p-8 border-primary/20 bg-primary/5 flex flex-col items-center text-center">
          <MessageCircle className="w-10 h-10 text-primary mb-4" />
          <h2 className="text-xl font-bold mb-2 text-foreground">Crisis Text Line</h2>
          <p className="text-sm text-foreground/60 mb-6">Text HOME to 741741 to connect with a crisis counselor.</p>
          <Button 
            className="w-full h-14 rounded-xl font-bold text-lg"
            onClick={() => window.open('sms:741741&body=HOME', '_self')}
          >
            Text 741741
          </Button>
        </div>
      </div>

      <div ref={resourcesRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Warning Signs */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">Warning Signs</h3>
          <div className="glass-card p-6 border-white/[0.06] space-y-4">
            {crisisWarningSigns.map((sign, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-crisis mt-1.5 shrink-0" />
                <p className="text-sm font-medium text-foreground/70 leading-relaxed">{sign}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Other Resources */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">Verified Channels</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crisisResources.map((resource) => (
              <div key={resource.id} className="glass-card p-6 border-white/[0.06] hover:bg-white/[0.02] transition-colors">
                <h4 className="font-bold text-base mb-2">{resource.name}</h4>
                <p className="text-xs text-foreground/50 leading-relaxed mb-4">{resource.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.04]">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{resource.contact}</span>
                  <span className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">{resource.availability}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Immediate Coping */}
      <div className="space-y-6 mb-16">
        <h3 className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1 text-center">In-the-moment stabilization</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {immediateCopingStrategies.map((strategy, i) => (
            <div key={i} className="glass-card p-6 border-white/[0.06] text-center">
              <div className="w-10 h-10 bg-white/[0.04] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-5 h-5 text-secondary" />
              </div>
              <h4 className="font-bold text-sm mb-2">{strategy.title}</h4>
              <p className="text-xs text-foreground/50 leading-relaxed">{strategy.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Plan CTA */}
      <div className="glass-card p-10 border-white/[0.08] bg-white/[0.01] text-center">
        <Shield className="w-12 h-12 text-primary mx-auto mb-6 opacity-50" />
        <h3 className="text-2xl font-bold mb-4">Personal Safety Plan</h3>
        <p className="text-foreground/50 max-w-xl mx-auto mb-8 font-medium leading-relaxed">
          A safety plan is a set of instructions that you can use when you're feeling overwhelmed or having thoughts of self-harm.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="outline" className="px-10 rounded-xl font-bold" onClick={() => setShowSafetyPlan(!showSafetyPlan)}>
            {showSafetyPlan ? 'Hide Editor' : 'Manage Safety Plan'}
          </Button>
          <Button variant="secondary" className="px-10 rounded-xl font-bold">
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </Button>
        </div>
      </div>

      {showSafetyPlan && (
        <div ref={safetyRef} className="glass-card p-10 border-primary/10 bg-primary/[0.02] mt-10 space-y-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h4 className="text-2xl font-bold mb-2">Safety Plan Editor</h4>
              <p className="text-sm text-foreground/50 font-medium max-w-2xl">
                Fill this out while you feel steady, so it is ready to use during a difficult moment.
              </p>
            </div>
            <Button onClick={saveSafetyPlan} className="rounded-xl px-8 font-bold">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Save Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30 mb-2">Warning Signs</h5>
                <p className="text-xs text-foreground/50 font-medium">{safetyPlanningSteps[0]}</p>
              </div>
              {safetyPlan.trustedContacts.map((contact, index) => (
                <input
                  key={`contact-${index}`}
                  value={contact}
                  onChange={(e) => updateSafetyPlan('trustedContacts', index, e.target.value)}
                  placeholder={`Trusted contact ${index + 1}`}
                  className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium"
                />
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30 mb-2">Safe Places</h5>
                <p className="text-xs text-foreground/50 font-medium">{safetyPlanningSteps[2]}</p>
              </div>
              {safetyPlan.safePlaces.map((place, index) => (
                <input
                  key={`place-${index}`}
                  value={place}
                  onChange={(e) => updateSafetyPlan('safePlaces', index, e.target.value)}
                  placeholder={`Safe place ${index + 1}`}
                  className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium"
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30 mb-2">Coping Strategies</h5>
              <p className="text-xs text-foreground/50 font-medium">{safetyPlanningSteps[1]}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {safetyPlan.copingStrategies.map((strategy, index) => (
                <input
                  key={`strategy-${index}`}
                  value={strategy}
                  onChange={(e) => updateSafetyPlan('copingStrategies', index, e.target.value)}
                  placeholder={`Coping strategy ${index + 1}`}
                  className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium"
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30 mb-2">Emergency Plan</h5>
              <p className="text-xs text-foreground/50 font-medium">{safetyPlanningSteps[4]}</p>
            </div>
            <textarea
              value={safetyPlan.emergencyPlan}
              onChange={(e) => setSafetyPlan((prev) => ({ ...prev, emergencyPlan: e.target.value }))}
              placeholder="Who will you call, where will you go, and what should you do first?"
              className="w-full min-h-[140px] px-5 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium resize-none"
            />
          </div>
        </div>
      )}
    </div>
  )
}
