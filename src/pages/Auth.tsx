import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { useNotifications } from '@/contexts/NotificationContext'
import { Brain, Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react'
import { STRINGS } from '@/config/site'

export default function AuthPage() {
  const { signUp, logIn, session } = useAuth()
  const { addNotification } = useNotifications()
  const navigate = useNavigate()
  const location = useLocation()
  
  const initialMode = (location.state as any)?.mode || 'login'
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      navigate('/dashboard')
    }
  }, [session, navigate])

  useEffect(() => {
    if ((location.state as any)?.mode) {
      setMode((location.state as any).mode)
    }
  }, [location.state])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)
    try {
      if (mode === 'signup') {
        await signUp(email, password, name)
        addNotification({
          title: STRINGS.auth.notifications.welcome.title,
          message: STRINGS.auth.notifications.welcome.message(name || 'User'),
          type: 'success',
          actionUrl: '/dashboard'
        })
      } else {
        await logIn(email, password)
        addNotification({
          title: STRINGS.auth.notifications.resume.title,
          message: STRINGS.auth.notifications.resume.message,
          type: 'info',
          actionUrl: '/dashboard'
        })
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials.')
      setIsLoading(false)
    }
  }

  if (session) {
    return null
  }

  return (
    <div className="min-h-full flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-heading font-bold tracking-tight">Svasthya</h1>
          <p className="text-foreground/55 text-sm mt-2 font-medium text-center max-w-sm">{STRINGS.auth.subtitle}</p>
        </div>

        <div className="glass-card p-8 md:p-10 border-white/[0.08]">
          <h2 className="text-2xl font-heading font-bold mb-2">
            {mode === 'signup' ? STRINGS.auth.createId : STRINGS.auth.resumeSession}
          </h2>
          <p className="text-sm text-foreground/45 mb-7 font-medium">
            {mode === 'signup'
              ? 'Set up a private space for check-ins, journaling, and practical support.'
              : 'Pick up where you left off with your journal, exercises, and recent check-ins.'}
          </p>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-crisis/10 border border-crisis/20 text-crisis text-[10px] font-bold uppercase tracking-widest leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">{STRINGS.auth.labels.name}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
                  <input 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    required={mode === 'signup'}
                    className="w-full pl-11 pr-4 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-foreground/20 font-medium" 
                    placeholder={STRINGS.auth.placeholders.name} 
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] ml-1">{STRINGS.auth.labels.email}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
                <input 
                  type="email"
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required
                  className="w-full pl-11 pr-4 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-foreground/20 font-medium" 
                  placeholder={STRINGS.auth.placeholders.email} 
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">{STRINGS.auth.labels.password}</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
                <input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required
                  className="w-full pl-11 pr-4 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-foreground/20 font-medium" 
                  placeholder={STRINGS.auth.placeholders.password} 
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-primary/10 mt-4" 
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {mode === 'signup' ? STRINGS.auth.buttons.initialize : STRINGS.auth.buttons.openVault}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center border-t border-border pt-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/30">
              {mode === 'signup' ? STRINGS.auth.toggle.signup.question : STRINGS.auth.toggle.login.question}
              <button
                className="ml-2 text-secondary font-bold hover:underline"
                onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
              >
                {mode === 'signup' ? STRINGS.auth.toggle.signup.action : STRINGS.auth.toggle.login.action}
              </button>
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-[10px] text-foreground/25 font-bold uppercase tracking-[0.2em] leading-relaxed px-10">
          {STRINGS.auth.encryptionNote}
        </p>
      </div>
    </div>
  )
}
