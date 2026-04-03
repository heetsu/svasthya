import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Plus, 
  Search,
  ChevronRight,
  Smile,
  Meh,
  Frown,
  Lock,
  BookOpen,
} from 'lucide-react'
import { animateIn, staggerReveal } from '@/lib/gsap'
import { JournalEntry, MoodRating } from '@/types'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { useAuth } from '@/contexts/AuthContext'
import { useNotifications } from '@/contexts/NotificationContext'
import { SITE_CONFIG, STRINGS } from '@/config/site'

const moodOptions: { value: MoodRating; label: string; color: string; icon: any }[] = [
  { value: 1, label: 'Terrible', color: 'text-rose-500', icon: Frown },
  { value: 3, label: 'Bad', color: 'text-orange-400', icon: Frown },
  { value: 5, label: 'Neutral', color: 'text-amber-400', icon: Meh },
  { value: 7, label: 'Good', color: 'text-blue-400', icon: Smile },
  { value: 9, label: 'Excellent', color: 'text-emerald-400', icon: Smile }
]

export default function Journal() {
  const { session, addJournal, listJournals, loading: authLoading } = useAuth()
  const { addNotification } = useNotifications()
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [showNewEntry, setShowNewEntry] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMood, setSelectedMood] = useState<MoodRating>(5)
  const [entryContent, setEntryContent] = useState('')
  const [isEncrypted, setIsEncrypted] = useState(true)
  
  const headerRef = useRef<HTMLDivElement>(null)
  const entriesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (authLoading) return
    if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.1 })
    loadEntries()
  }, [session, authLoading])

  useEffect(() => {
    if (entries.length > 0 && entriesRef.current) {
      const items = entriesRef.current.querySelectorAll('.journal-card')
      const revert = staggerReveal(items as any, { delay: 0.05 })
      return () => { if (revert) revert() }
    }
  }, [entries, searchQuery])

  const loadEntries = async () => {
    if (!session) return
    try {
      const rows = await listJournals()
      const mapped: JournalEntry[] = (rows || []).map((r: any) => ({
        id: String(r.id),
        timestamp: r.timestamp,
        mood: r.mood || 'neutral',
        moodRating: r.mood_rating ?? 5,
        content: r.content || '',
        tags: r.tags || [],
        encrypted: !!r.encrypted,
      }))
      setEntries(mapped)
    } catch (err) {
      console.error('Vault Linkage Error:', err)
    }
  }

  const filteredEntries = entries.filter(entry => 
    entry.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const createEntry = async () => {
    if (!entryContent.trim() || !session) return
    try {
      await addJournal({
        mood: selectedMood > 6 ? 'good' : selectedMood < 4 ? 'bad' : 'neutral',
        moodRating: selectedMood,
        content: entryContent,
        tags: [],
        encrypted: isEncrypted,
      })
      await loadEntries()
      addNotification({ title: STRINGS.journal.notifications.streamSaved.title, message: STRINGS.journal.notifications.streamSaved.message, type: 'success' })
      setShowNewEntry(false)
      setEntryContent('')
    } catch (err: any) {
      alert(`Encryption Error: ${err?.message}`)
    }
  }

  if (authLoading) {
    return <div className="min-h-screen bg-background" />
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-5xl mx-auto pt-12 text-foreground">
      <div ref={headerRef} className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <div>
          <h1 className="text-5xl font-heading font-bold tracking-tighter mb-3">{SITE_CONFIG.navigation.journal}</h1>
          <p className="text-foreground/40 font-medium text-lg uppercase tracking-widest text-xs">{STRINGS.journal.subtitle}</p>
        </div>
        <Button onClick={() => setShowNewEntry(true)} size="lg" className="h-16 px-10 rounded-[2rem] font-bold shadow-2xl bg-primary text-primary-foreground border-none hover:scale-105 transition-all">
          <Plus className="w-6 h-6 mr-2" /> {STRINGS.journal.newEntry}
        </Button>
      </div>

      {showNewEntry && (
        <div className="glass-card p-12 mb-16 animate-in slide-in-from-top-8 duration-1000 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-secondary to-primary" />
          <h2 className="text-2xl font-bold mb-10 tracking-tight text-foreground/90">{STRINGS.journal.newEntryModal.title}</h2>
          
          <div className="mb-12">
            <label className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-6 block ml-1">{STRINGS.journal.newEntryModal.currentState}</label>
            <div className="flex gap-4">
              {moodOptions.map((mood) => (
                <button key={mood.value} onClick={() => setSelectedMood(mood.value)} className={`flex-1 py-6 rounded-[1.5rem] border transition-all flex flex-col items-center gap-4 ${selectedMood === mood.value ? 'bg-primary/10 border-primary/40 shadow-inner scale-105' : 'bg-foreground/[0.02] border-border hover:bg-foreground/[0.04]'}`}>
                  <mood.icon className={`w-8 h-8 ${selectedMood === mood.value ? 'text-primary' : 'text-foreground/20'}`} />
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedMood === mood.value ? 'text-foreground' : 'text-foreground/20'}`}>{mood.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <label className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.4em] mb-6 block ml-1">{STRINGS.journal.newEntryModal.mentalStream}</label>
            <textarea value={entryContent} onChange={(e) => setEntryContent(e.target.value)} placeholder={STRINGS.journal.newEntryModal.entryPlaceholder} className="w-full h-80 p-10 bg-foreground/[0.01] border border-border rounded-[2rem] text-foreground text-lg placeholder:text-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none font-medium leading-relaxed" />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <label className="flex items-center space-x-5 cursor-pointer group">
              <input type="checkbox" checked={isEncrypted} onChange={(e) => setIsEncrypted(e.target.checked)} className="sr-only" />
              <div className={`w-14 h-8 rounded-full transition-all relative ${isEncrypted ? 'bg-primary shadow-[0_0_20px_rgba(var(--primary),0.4)]' : 'bg-foreground/[0.1]'}`}>
                <div className={`absolute top-1.5 left-1.5 w-5 h-5 bg-white rounded-full transition-transform ${isEncrypted ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30 group-hover:text-primary transition-colors">{STRINGS.journal.newEntryModal.encryptionLabel}</span>
            </label>

            <div className="flex gap-6 w-full md:w-auto">
              <Button variant="ghost" onClick={() => setShowNewEntry(false)} className="px-8 font-bold uppercase tracking-widest text-[10px] text-foreground/40 hover:text-foreground">{STRINGS.journal.newEntryModal.abort}</Button>
              <Button onClick={createEntry} disabled={!entryContent.trim()} className="h-16 px-12 rounded-2xl font-bold uppercase tracking-widest text-xs bg-primary text-primary-foreground border-none shadow-2xl">{STRINGS.journal.newEntryModal.initializeCommit}</Button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-16">
        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/10 group-hover:text-primary/40 transition-colors" />
          <input type="text" placeholder="Search your journal..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-16 pr-8 py-6 bg-foreground/[0.01] border border-border group-hover:border-primary/20 rounded-[2rem] text-base focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-foreground/10 font-medium text-foreground" />
        </div>
      </div>

      <div ref={entriesRef} className="space-y-8">
        {filteredEntries.map((entry) => (
          <div key={entry.id} className="journal-card glass-card p-10 hover:border-primary/20 transition-all group cursor-pointer relative overflow-hidden">
            <div className="flex items-start justify-between mb-8 text-foreground">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-foreground/[0.02] border border-border flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  {entry.moodRating >= 7 ? <Smile className="w-8 h-8 text-emerald-500 opacity-80" /> : entry.moodRating <= 3 ? <Frown className="w-8 h-8 text-rose-500 opacity-80" /> : <Meh className="w-8 h-8 text-amber-500 opacity-80" />}
                </div>
                <div>
                  <div className="flex items-center gap-4">
                    <span className="font-heading font-bold text-3xl tracking-tighter text-foreground/80">{entry.moodRating}.0</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/20">{formatRelativeTime(entry.timestamp)}</span>
                  </div>
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mt-2 opacity-60">{formatDate(entry.timestamp)}</p>
                </div>
              </div>
              {entry.encrypted && <div className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 flex items-center gap-2 shadow-sm"><Lock className="w-3 h-3 text-primary opacity-60" /><span className="text-[8px] font-bold uppercase tracking-widest text-primary opacity-60">{STRINGS.journal.entryBadge.secured}</span></div>}
            </div>
            <p className="text-foreground/60 leading-relaxed font-medium text-lg line-clamp-4">{entry.content}</p>
            <div className="mt-8 pt-8 border-t border-border flex items-center justify-between opacity-30 group-hover:opacity-100 transition-opacity">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-foreground/40">{STRINGS.journal.entryFooter}</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform text-primary" />
            </div>
          </div>
        ))}
        {filteredEntries.length === 0 && (
          <div className="text-center py-32 glass-card border-dashed border-border opacity-30"><BookOpen className="w-16 h-16 mx-auto mb-8 opacity-20 text-foreground" /><h3 className="text-2xl font-bold tracking-tighter text-foreground">{STRINGS.journal.emptyState.title}</h3></div>
        )}
      </div>
    </div>
  )
}
