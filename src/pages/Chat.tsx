import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Send, 
  Trash2, 
  Brain, 
  User, 
  Loader2,
  ChevronLeft,
  Wind,
  Shield,
  Zap,
  FileBarChart,
  Plus
} from 'lucide-react'
import { useChat } from '@/contexts/ChatContext'
import { useAuth } from '@/contexts/AuthContext'
import { animateIn } from '@/lib/gsap'
import { formatRelativeTime } from '@/lib/utils'
import { useNavigate } from 'react-router-dom'
import { AssessmentResult } from '@/types'
import { AI_CONFIG, STRINGS } from '@/config/site'

const formatMessage = (text: string) => {
  if (!text) return null;
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let currentParagraph: string[] = [];

  const flushParagraph = (key: string | number) => {
    if (currentParagraph.length > 0) {
      let content = currentParagraph.join(' ');
      const parts = content.split(/(\*\*.*?\*\*)/g);
      const processedParts = parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="text-primary font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      elements.push(<p key={key} className="mb-3 last:mb-0 leading-relaxed text-foreground">{processedParts}</p>);
      currentParagraph = [];
    }
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('* ') || trimmed.startsWith('• ')) {
      flushParagraph(`p-${i}`);
      const bulletContent = trimmed.slice(2);
      const parts = bulletContent.split(/(\*\*.*?\*\*)/g);
      const processedParts = parts.map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-primary font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      elements.push(
        <div key={`li-${i}`} className="flex gap-3 mb-2 pl-1">
          <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0 opacity-60" />
          <span className="flex-1 leading-relaxed opacity-80 text-foreground">{processedParts}</span>
        </div>
      );
    } 
    else if (trimmed.startsWith('### ')) {
      flushParagraph(`p-${i}`);
      elements.push(<h3 key={`h3-${i}`} className="text-lg font-bold text-foreground mt-6 mb-3 tracking-tight">{trimmed.slice(4)}</h3>);
    }
    else if (trimmed.startsWith('## ')) {
      flushParagraph(`p-${i}`);
      elements.push(<h2 key={`h2-${i}`} className="text-xl font-bold text-foreground mt-8 mb-4 tracking-tight border-b border-border pb-2">{trimmed.slice(3)}</h2>);
    }
    else if (trimmed === '') {
      flushParagraph(`p-${i}`);
    } else {
      currentParagraph.push(trimmed);
    }
  });

  flushParagraph('final');
  return elements;
};

export default function Chat() {
  const { messages, isTyping, sendMessage, sendContext, clearChat } = useChat()
  const { listAssessments } = useAuth()
  const [input, setInput] = useState('')
  const [latestResult, setLatestResult] = useState<AssessmentResult | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (headerRef.current) animateIn(headerRef.current, 'slide-up', { delay: 0.2 })
    const loadLatestMetrics = async () => {
      const history = await listAssessments()
      if (history && history.length > 0) setLatestResult(history[0].result)
    }
    loadLatestMetrics()
    scrollToBottom()
  }, [])

  useEffect(() => { scrollToBottom() }, [messages, isTyping])

  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }

  const handleSend = async (e?: React.FormEvent, customText?: string) => {
    e?.preventDefault()
    const textToSend = customText || input
    if (!textToSend.trim() || isTyping) return
    setInput('')
    await sendMessage(textToSend.trim())
  }

  const insertReport = async () => {
    if (!latestResult || isTyping) return
    const summary = `Clinical Metrics Summary:\n- Severity: ${latestResult.overallSeverity}\n- PHQ-9: ${latestResult.scores.depression}\n- GAD-7: ${latestResult.scores.anxiety}\n- PCL-5: ${latestResult.scores.ptsd}`
    await sendContext('Latest check-in', summary)
  }

  const suggestedPrompts = STRINGS.chat.suggestedPrompts.map((p, i) => ({
    label: p.label,
    text: p.text,
    icon: i === 0 ? Wind : i === 1 ? Shield : Zap
  }))

  return (
    <div className="relative flex flex-col h-[calc(100vh-5rem)] max-w-5xl mx-auto px-6 pt-8 pb-10 overflow-hidden text-foreground">
      <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div ref={headerRef} className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-foreground/[0.03] border border-border hover:bg-foreground/[0.05]" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </Button>
          <div>
            <h1 className="text-3xl font-heading font-bold tracking-tight text-foreground">{STRINGS.chat.title}</h1>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" /> {STRINGS.chat.active}
              </p>
              <div className="w-1 h-1 rounded-full bg-border" />
              <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest flex items-center gap-1.5">
                <Shield className="w-3 h-3" /> {STRINGS.chat.secureVault}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          {latestResult && (
            <Button variant="outline" onClick={insertReport} disabled={isTyping} className="btn-action bg-primary/5 text-primary border-primary/20 hidden md:flex items-center gap-2">
              <FileBarChart className="w-4 h-4" /> <span>{STRINGS.chat.insertMetricsButton}</span>
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={clearChat} className="w-12 h-12 rounded-2xl text-foreground/20 hover:text-red-500">
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 glass-card p-0 mb-6 flex flex-col overflow-hidden relative z-10 shadow-2xl border-border">
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {messages.length <= 1 && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-8 opacity-80">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center border border-primary/20 animate-pulse shadow-xl">
                <Brain className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold tracking-tight text-foreground">{STRINGS.chat.howCanISupport}</h3>
                <p className="text-sm text-foreground/40 font-medium leading-relaxed">{AI_CONFIG.initialMessage}</p>
              </div>
              <div className="grid grid-cols-1 gap-3 w-full">
                {latestResult && (
                  <button onClick={insertReport} className="p-5 rounded-2xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all text-left flex items-center justify-between group">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">{STRINGS.chat.analyzeMetrics}</span>
                    <Plus className="w-4 h-4 text-primary opacity-40" />
                  </button>
                )}
                {suggestedPrompts.map((prompt, i) => (
                  <button key={i} onClick={() => handleSend(undefined, prompt.text)} className="p-5 rounded-2xl bg-foreground/[0.02] border border-border hover:bg-foreground/[0.04] transition-all text-left flex items-center gap-4 group">
                    <prompt.icon className="w-5 h-5 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                    <span className="text-xs font-bold uppercase tracking-widest text-foreground/50 group-hover:text-foreground transition-colors">{prompt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            (msg.role === 'assistant' && !msg.content) ? null : (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                <div className={`flex gap-5 max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border shadow-md ${msg.role === 'user' ? 'bg-primary text-primary-foreground border-primary/20' : 'bg-foreground/[0.03] border-border text-primary'}`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Brain className="w-5 h-5" />}
                  </div>
                  <div className={`space-y-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className={`px-6 py-4 rounded-3xl text-[15px] font-medium leading-relaxed whitespace-pre-wrap shadow-sm ${msg.role === 'user' ? 'bg-foreground text-background rounded-tr-none' : 'bg-foreground/[0.03] border border-border text-foreground rounded-tl-none'} ${msg.content.startsWith('[NEURAL_CONTEXT_INSERT]') ? 'italic opacity-50 text-xs py-3 border-dashed border-primary/30' : ''}`}>
                      {msg.role === 'assistant' ? formatMessage(msg.content) : msg.content}
                    </div>
                    <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest px-2">{formatRelativeTime(msg.timestamp)}</p>
                  </div>
                </div>
              </div>
            )
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-5 max-w-[85%]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-primary/10 border border-primary/20 text-primary shadow-sm"><Brain className="w-5 h-5" /></div>
                <div className="bg-foreground/[0.02] border border-border px-6 py-4 rounded-3xl rounded-tl-none flex items-center"><div className="flex gap-1.5"><span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} /><span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} /><span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} /></div></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-8 border-t border-border bg-foreground/[0.01] backdrop-blur-md">
          <form onSubmit={handleSend} className="flex gap-4">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={STRINGS.chat.placeholder(latestResult !== null)} className="flex-1 bg-foreground/[0.02] border border-border hover:border-primary/30 rounded-2xl px-6 py-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-foreground/20 text-foreground" />
            <Button type="submit" disabled={!input.trim() || isTyping} className="w-16 h-16 rounded-2xl shadow-xl bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-all">
              {isTyping ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            </Button>
          </form>
          <div className="flex items-center justify-between mt-6 px-2 opacity-30">
            <div className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-foreground" /><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-foreground">{STRINGS.chat.secureNote}</p></div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-foreground">{STRINGS.chat.protocol}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
