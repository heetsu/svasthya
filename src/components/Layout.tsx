import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { 
  Brain, 
  BookOpen, 
  User,
  LogOut,
  Bell,
  Activity,
  Globe,
  MessageCircle,
  Sun,
  Moon
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useNotifications } from '@/contexts/NotificationContext'
import { useTheme } from '@/components/theme-provider'
import { SITE_CONFIG, STRINGS } from '@/config/site'
import { gsap } from 'gsap'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { session, logOut } = useAuth()
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()
  const { theme, toggleTheme } = useTheme()
  
  const notifRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, { x: e.clientX - 16, y: e.clientY - 16, duration: 0.4, ease: 'power2.out' })
      gsap.to(cursorDotRef.current, { x: e.clientX - 3, y: e.clientY - 3, duration: 0.1 })
    }
    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .cursor-pointer')) {
        gsap.to(cursorRef.current, { scale: 1.8, duration: 0.3 })
        gsap.to(cursorDotRef.current, { scale: 0, duration: 0.2 })
      }
    }
    const handleHoverEnd = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .cursor-pointer')) {
        gsap.to(cursorRef.current, { scale: 1, duration: 0.3 })
        gsap.to(cursorDotRef.current, { scale: 1, duration: 0.2 })
      }
    }
    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleHoverStart)
    window.addEventListener('mouseout', handleHoverEnd)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleHoverStart)
      window.removeEventListener('mouseout', handleHoverEnd)
    }
  }, [])

  const navItems = [
    { label: SITE_CONFIG.navigation.dashboard, href: '/dashboard', icon: Activity },
    { label: SITE_CONFIG.navigation.chat, href: '/chat', icon: MessageCircle },
    { label: SITE_CONFIG.navigation.assessment, href: '/assessment', icon: Brain },
    { label: SITE_CONFIG.navigation.exercises, href: '/exercises', icon: BookOpen },
    { label: SITE_CONFIG.navigation.resources, href: '/resources', icon: Globe },
  ]

  const isActive = (href: string) => location.pathname === href || (href !== '/' && location.pathname.startsWith(href))

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-mesh" />
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      <div ref={cursorDotRef} className="custom-cursor-dot hidden md:block" />

      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-4">
        <div
          className={`mx-auto max-w-[1500px] h-20 rounded-[1.75rem] px-4 md:px-6 flex items-center justify-between transition-all duration-500 ${
            isScrolled || location.pathname !== '/'
              ? 'bg-background/76 backdrop-blur-2xl border border-border shadow-[0_18px_50px_-28px_rgba(15,23,42,0.45)]'
              : 'bg-background/42 backdrop-blur-xl border border-transparent'
          }`}
        >
          <Link to="/" className="flex items-center gap-3 group relative z-10 shrink-0">
            <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <span className="block text-xl font-heading font-bold tracking-tight text-foreground">{SITE_CONFIG.name}</span>
            </div>
          </Link>

          <nav className="hidden md:flex flex-1 max-w-[820px] mx-6 items-center justify-center gap-2 rounded-[1.4rem] bg-transparent px-1 py-1">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href}>
                <Button
                  variant="ghost"
                  className={`h-12 px-5 rounded-[1rem] text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive(item.href)
                      ? 'bg-primary text-primary-foreground shadow-[0_14px_30px_-18px_rgba(var(--primary),0.8),inset_0_1px_0_rgba(255,255,255,0.16)]'
                      : 'text-foreground/62 bg-foreground/[0.025] shadow-[0_10px_24px_-20px_rgba(15,23,42,0.65),inset_0_1px_0_rgba(255,255,255,0.04)] hover:text-foreground hover:bg-foreground/[0.04] hover:-translate-y-[1px]'
                  }`}
                >
                  <item.icon className={`w-4 h-4 mr-3 transition-transform ${isActive(item.href) ? 'scale-110 opacity-100' : 'opacity-70'}`} />
                  <span>{item.label}</span>
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 relative z-10 shrink-0">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="w-10 h-10 rounded-2xl text-foreground/60 hover:text-foreground hover:bg-foreground/[0.04]">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>

          <div className="relative">
            <Button variant="ghost" size="icon" className={`w-10 h-10 rounded-2xl ${showNotifications ? 'bg-foreground/[0.05]' : 'text-foreground/60 hover:bg-foreground/[0.04]'}`} onClick={() => setShowNotifications(!showNotifications)}>
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background animate-pulse" />}
            </Button>
            {showNotifications && (
              <div ref={notifRef} className="absolute right-0 top-14 w-80 md:w-96 glass-card p-0 overflow-hidden shadow-2xl z-50">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-foreground/60">{STRINGS.layout.notifications.title}</h3>
                  <button onClick={markAllAsRead} className="text-[8px] font-bold uppercase text-primary hover:opacity-80">{STRINGS.layout.notifications.clearAll}</button>
                </div>
                <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div key={n.id} className={`p-5 border-b border-border flex gap-4 hover:bg-foreground/[0.02] cursor-pointer ${!n.read ? 'bg-primary/[0.03]' : ''}`} onClick={() => { markAsRead(n.id); if (n.actionUrl) { navigate(n.actionUrl); setShowNotifications(false); } }}>
                        <div className="flex-1">
                          <p className={`text-xs font-bold ${!n.read ? 'text-primary' : 'text-foreground/70'}`}>{n.title}</p>
                          <p className="text-[10px] text-foreground/50 mt-1">{n.message}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center opacity-40"><p className="text-[10px] font-bold text-foreground">{STRINGS.layout.notifications.empty}</p></div>
                  )}
                </div>
              </div>
            )}
          </div>
          
          {session ? (
            <div className="flex items-center gap-2 rounded-[1.2rem] bg-transparent p-1">
              <Link to="/profile" className="w-10 h-10 rounded-2xl bg-foreground/[0.04] flex items-center justify-center transition-all shadow-[0_10px_24px_-20px_rgba(15,23,42,0.65),inset_0_1px_0_rgba(255,255,255,0.04)] hover:bg-foreground/[0.06]">
                <User className="w-5 h-5 text-foreground/60 hover:text-primary" />
              </Link>
              <Button variant="ghost" size="icon" onClick={() => { logOut(); navigate('/'); }} className="w-10 h-10 rounded-2xl text-foreground/40 bg-foreground/[0.04] shadow-[0_10px_24px_-20px_rgba(15,23,42,0.65),inset_0_1px_0_rgba(255,255,255,0.04)] hover:text-red-500 hover:bg-red-500/8">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={() => navigate('/auth')} className="h-10 px-6 rounded-xl font-bold uppercase tracking-widest text-[10px] bg-primary text-primary-foreground border-none shadow-lg">
              {STRINGS.landing.openVault}
            </Button>
          )}
        </div>
        </div>
      </header>

      <main className="flex-1 pb-24 md:pb-0 pt-28">
        {children}
      </main>

      <nav className="md:hidden fixed bottom-6 left-6 right-6 z-50 glass-panel rounded-[2rem] px-4 h-20 flex items-center justify-around shadow-2xl">
        {navItems.map((item, i) => (
          <Link key={i} to={item.href} className={`flex flex-col items-center justify-center flex-1 h-full transition-all ${isActive(item.href) ? 'text-primary bg-primary/5 rounded-2xl' : 'text-foreground/60 hover:text-foreground'}`}>
            <item.icon className="w-5 h-5 mb-1.5" />
            <span className="text-[8px] font-bold uppercase tracking-widest">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
