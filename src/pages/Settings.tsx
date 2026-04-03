import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Settings as SettingsIcon, 
  User, 
  Shield, 
  Bell, 
  Palette, 
  Trash2,
  Lock,
  LogOut
} from 'lucide-react'
import { animateIn } from '@/lib/gsap'
import { useTheme } from '@/components/theme-provider'
import { useAuth } from '@/contexts/AuthContext'

export default function Settings() {
  const { session, logOut } = useAuth()
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  
  const headerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.2 })
    if (contentRef.current) animateIn(contentRef.current, 'slide-up', { delay: 0.4 })
  }, [])

  const tabs = [
    { id: 'profile', name: 'Identity', icon: User },
    { id: 'preferences', name: 'Interface', icon: Palette },
    { id: 'privacy', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Alerts', icon: Bell }
  ]

  const handleWipeData = () => {
    if (confirm('Are you sure? This will permanently delete all local data.')) {
      localStorage.clear()
      window.location.href = '/'
    }
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12">
      <div ref={headerRef} className="text-center mb-16">
        <div className="w-16 h-16 bg-white/[0.04] border border-white/[0.08] rounded-2xl flex items-center justify-center mx-auto mb-6">
          <SettingsIcon className="w-8 h-8 text-foreground/40" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-foreground/50 font-medium">Adjust your interface, privacy, and local data preferences.</p>
      </div>

      <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold text-[10px] uppercase tracking-widest ${
                activeTab === tab.id 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-foreground/30 hover:text-foreground/60 hover:bg-white/[0.02]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-white/[0.04]">
            <button 
              onClick={logOut}
              className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-crisis/60 hover:text-crisis hover:bg-crisis/5 transition-all font-bold text-[10px] uppercase tracking-widest"
            >
              <LogOut className="w-4 h-4" />
              Terminate Session
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="glass-card p-10 border-white/[0.06] min-h-[400px]">
            {activeTab === 'profile' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Identity</h2>
                  <p className="text-sm text-foreground/40 font-medium">Your profile information is stored exclusively on this device.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest ml-1">Display Name</label>
                    <input 
                      type="text" 
                      defaultValue={session?.name}
                      className="w-full px-5 py-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest ml-1">Email (Local ID)</label>
                    <input 
                      type="email" 
                      defaultValue={session?.email}
                      disabled
                      className="w-full px-5 py-4 bg-white/[0.01] border border-white/[0.04] rounded-xl text-sm font-medium text-foreground/20 cursor-not-allowed"
                    />
                  </div>
                </div>
                <Button className="rounded-xl px-8 font-bold">Update Profile</Button>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Interface</h2>
                  <p className="text-sm text-foreground/40 font-medium">Customize the visual behavior of Svasthya.</p>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest ml-1 block">Theme Engine</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['light', 'dark', 'system'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTheme(t as any)}
                        className={`py-4 rounded-xl border font-bold text-[10px] uppercase tracking-widest transition-all ${
                          theme === t 
                            ? 'bg-secondary/10 border-secondary/40 text-secondary' 
                            : 'bg-white/[0.03] border-white/[0.06] text-foreground/30'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Security</h2>
                  <p className="text-sm text-foreground/40 font-medium">Manage your zero-knowledge encryption protocols.</p>
                </div>

                <div className="space-y-4">
                  <div className="glass-card p-6 border-white/[0.04] bg-white/[0.01] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                        <Lock className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Local AES-256</p>
                        <p className="text-[10px] text-foreground/30 uppercase tracking-widest">Active Protocol</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Secured</span>
                  </div>

                  <Button variant="outline" className="w-full h-14 rounded-xl font-bold border-white/[0.08] text-foreground/60 hover:text-white" onClick={handleWipeData}>
                    <Trash2 className="w-4 h-4 mr-2 text-crisis" /> Wipe local data
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
