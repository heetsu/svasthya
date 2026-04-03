import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAssessment } from '@/contexts/AssessmentContext'
import { useAuth } from '@/contexts/AuthContext'
import { useNotifications } from '@/contexts/NotificationContext'
import { Button } from '@/components/ui/button'
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  AlertTriangle, 
  Shield,
  Activity,
  ChevronRight
} from 'lucide-react'
import { animateIn } from '@/lib/gsap'
import { STRINGS } from '@/config/site'

export default function Assessment() {
  const navigate = useNavigate()
  const { session, addAssessment } = useAuth()
  const { addNotification } = useNotifications()
  const { 
    state, 
    startAssessment, 
    nextQuestion, 
    previousQuestion, 
    addResponse, 
    getCurrentQuestion, 
    getProgress, 
    getEstimatedTimeRemaining,
    completeAssessment,
  } = useAssessment()
  
  const [currentAnswer, setCurrentAnswer] = useState<string | number | boolean>('')
  const questionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!state.currentSession) {
      startAssessment(session?.userId || 'guest-user')
    }
  }, [state.currentSession, startAssessment, session])

  useEffect(() => {
    if (questionRef.current) {
      animateIn(questionRef.current, 'slide-up', { delay: 0.1 })
    }
  }, [state.currentQuestionIndex])

  const currentQuestion = getCurrentQuestion()
  const progress = getProgress()
  const timeRemaining = getEstimatedTimeRemaining()

  const handleNext = () => {
    if (currentQuestion && currentAnswer !== '') {
      addResponse(currentQuestion.id, currentAnswer)
      setCurrentAnswer('')
      nextQuestion()
    }
  }

  const handleComplete = async () => {
    if (currentQuestion && currentAnswer !== '') {
      addResponse(currentQuestion.id, currentAnswer)
    }
    
    const result = completeAssessment()
    if (result) {
      addNotification({
        title: STRINGS.assessment.notifications.screeningLogged.title,
        message: STRINGS.assessment.notifications.screeningLogged.message(result.overallSeverity),
        type: result.crisisLevel !== 'none' ? 'crisis' : 'success',
        actionUrl: '/assessment/results'
      })

      if (session) {
        try {
          await addAssessment({
            responses: state.responses,
            result: result
          })
        } catch (err) {
          console.error('Vault Commit Error:', err)
        }
      }
      navigate('/assessment/results', { state: { result } })
    }
  }

  const isLastQuestion = state.currentQuestionIndex === state.questions.length - 1

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-10 h-10 text-primary animate-pulse mx-auto mb-4" />
          <p className="text-foreground/40 font-bold uppercase tracking-widest text-[10px]">{STRINGS.assessment.initializing}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full pb-20 px-6 max-w-3xl mx-auto pt-12">
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em]">{STRINGS.assessment.protocolLabel}</span>
            <span className="text-[10px] font-bold text-foreground/20 uppercase tracking-[0.3em]">{state.currentQuestionIndex + 1} / {state.questions.length}</span>
          </div>
          <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-[0.3em]">{STRINGS.assessment.timeRemaining.replace('{minutes}', String(timeRemaining))}</span>
        </div>
        <div className="w-full h-1 bg-foreground/[0.05] rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-700 ease-out shadow-[0_0_15px_rgba(var(--primary),0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div ref={questionRef} className="glass-card p-12 mb-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
        <div className="flex items-center gap-4 mb-10">
          <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-current opacity-60 ${
            currentQuestion.category === 'depression' ? 'text-blue-400' :
            currentQuestion.category === 'anxiety' ? 'text-teal-400' :
            'text-orange-400'
          }`}>
            {currentQuestion.category}
          </span>
          {currentQuestion.crisisIndicator && (
            <span className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 flex items-center gap-2">
              <AlertTriangle className="w-3 h-3" /> Sensitive Content
            </span>
          )}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-12 leading-tight">
          {currentQuestion.text}
        </h2>

        <div className="space-y-4">
          {currentQuestion.type === 'scale' && currentQuestion.scale && (
            currentQuestion.scale.labels.map((label, i) => (
              <button
                key={i}
                onClick={() => setCurrentAnswer(i)}
                className={`w-full p-6 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                  currentAnswer === i
                    ? 'bg-primary/10 border-primary/40 shadow-inner'
                    : 'bg-foreground/[0.02] border-border hover:bg-foreground/[0.04]'
                }`}
              >
                <span className={`font-bold text-base transition-colors ${currentAnswer === i ? 'text-primary' : 'text-foreground/60 group-hover:text-foreground'}`}>
                  {label}
                </span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  currentAnswer === i ? 'border-primary bg-primary scale-110' : 'border-border'
                }`}>
                  {currentAnswer === i && <CheckCircle className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            ))
          )}

          {currentQuestion.type === 'boolean' && (
            <div className="grid grid-cols-2 gap-6">
              {[true, false].map((val) => (
                <button
                  key={val.toString()}
                  onClick={() => setCurrentAnswer(val)}
                  className={`p-10 rounded-[2rem] border transition-all text-center group ${
                    currentAnswer === val
                      ? 'bg-primary/10 border-primary/40 shadow-inner'
                      : 'bg-foreground/[0.02] border-border hover:bg-foreground/[0.04]'
                  }`}
                >
                  <span className={`text-2xl font-bold transition-all ${currentAnswer === val ? 'text-primary scale-110' : 'text-foreground/40 group-hover:text-foreground'}`}>
                    {val ? 'Yes' : 'No'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-6">
        <Button
          variant="ghost"
          onClick={previousQuestion}
          disabled={state.currentQuestionIndex === 0}
          className="h-14 px-8 rounded-2xl font-bold text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Previous
        </Button>

        {isLastQuestion ? (
          <Button
            onClick={handleComplete}
            disabled={currentAnswer === ''}
            className="h-14 px-12 rounded-2xl font-bold bg-primary text-primary-foreground shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            {STRINGS.assessment.submit} <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={currentAnswer === ''}
            className="h-14 px-12 rounded-2xl font-bold hover:scale-105 transition-all"
          >
            {STRINGS.assessment.continue} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>

      <div className="mt-16 text-center opacity-30">
        <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-foreground/[0.02] border border-border">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-bold text-foreground/60 uppercase tracking-[0.2em]">{STRINGS.assessment.encryptionNote}</span>
        </div>
      </div>
    </div>
  )
}
