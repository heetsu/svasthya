import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { AI_CONFIG } from '@/config/site'
import { useAuth } from '@/contexts/AuthContext'

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

interface ChatContextType {
  messages: Message[]
  isTyping: boolean
  sendMessage: (content: string) => Promise<void>
  sendContext: (title: string, contextData: string) => Promise<void>
  clearChat: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)

  const storageKey = `svasthya_chat_history_${session?.userId || 'guest'}`

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        const withDates = parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }))
        setMessages(withDates)
      } catch (e) {
        console.error('Failed to parse chat history', e)
        initializeDefaultMessage()
      }
    } else {
      initializeDefaultMessage()
    }
  }, [storageKey])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(messages))
  }, [messages, storageKey])

  const initializeDefaultMessage = () => {
    setMessages([{
      id: 'initial',
      role: 'assistant',
      content: AI_CONFIG.initialMessage,
      timestamp: new Date()
    }])
  }

  const callGeminiStream = async (history: Message[], assistantMessageId: string) => {
    const { apiKey, baseUrl, systemPrompt } = AI_CONFIG.api
    
    if (!apiKey) {
      setMessages(prev => prev.map(m => m.id === assistantMessageId ? {
        ...m, 
        content: 'Configuration error: chat support is not configured for this session.'
      } : m))
      setIsTyping(false)
      return
    }

    try {
      const contents = history.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }))

      const payload = {
        contents: [
          { role: 'user', parts: [{ text: `[CORE_INSTRUCTIONS]: ${systemPrompt}` }] },
          { role: 'model', parts: [{ text: 'Guidance context received. Svasthya AI is ready.' }] },
          ...contents
        ],
        generationConfig: {
          temperature: 0.75,
          maxOutputTokens: 32768,
          topP: 0.9,
          topK: 40
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_NONE"
          }
        ]
      }

      const response = await fetch(`${baseUrl}&key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `Terminal Error: ${response.status}`);
      }

      if (!response.body) throw new Error("Null payload stream");

      const reader = response.body.getReader()
      const decoder = new TextDecoder("utf-8")
      let done = false
      let currentText = ""
      let buffer = ""

      while (!done) {
        const { value, done: readerDone } = await reader.read()
        done = readerDone
        
        if (value) {
          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split(/\n/)
          buffer = lines.pop() || ""

          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed || !trimmed.startsWith('data: ')) continue
            
            const jsonStr = trimmed.substring(6)
            if (jsonStr === '[DONE]') continue

            try {
              const data = JSON.parse(jsonStr)
              const candidate = data.candidates?.[0]
              
              if (candidate) {
                const textChunk = candidate.content?.parts?.[0]?.text
                
                if (textChunk) {
                  currentText += textChunk
                  setMessages(prev => prev.map(m => 
                    m.id === assistantMessageId ? { ...m, content: currentText } : m
                  ))
                }
                
                if (candidate.finishReason && candidate.finishReason !== 'STOP') {
                  currentText += `\n\n*[System Alert: Stream terminated by neural safeguard. Reason: ${candidate.finishReason}]*`
                  setMessages(prev => prev.map(m => 
                    m.id === assistantMessageId ? { ...m, content: currentText } : m
                  ))
                }
              }
            } catch (e) {
              // Partial line handled by buffer
            }
          }
        }
      }
    } catch (error: any) {
      console.error('Chat stream error:', error)
      setMessages(prev => prev.map(m => m.id === assistantMessageId ? {
        ...m, 
        content: `Connection interrupted: ${error.message || 'Please try again.'}`
      } : m))
    } finally {
      setIsTyping(false)
    }
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date()
    }

    const assistantMessageId = `ai_${Date.now()}`
    const placeholderAssistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '', 
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage, placeholderAssistantMessage])
    setIsTyping(true)

    const history = messages.filter(m => m.id !== 'initial' && m.role !== 'system')
    const apiHistory = [...history, userMessage].slice(-AI_CONFIG.contextWindow)

    callGeminiStream(apiHistory, assistantMessageId)
  }

  const sendContext = async (title: string, contextData: string) => {
    const contextMessage: Message = {
      id: `sys_${Date.now()}`,
      role: 'user',
      content: `[NEURAL_CONTEXT_INSERT]: ${title}\n\n${contextData}\n\nPlease analyze this data and provide supportive guidance based on these metrics.`,
      timestamp: new Date()
    }

    const assistantMessageId = `ai_${Date.now()}`
    const placeholderAssistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '', 
      timestamp: new Date()
    }

    setMessages(prev => [...prev, contextMessage, placeholderAssistantMessage])
    setIsTyping(true)

    const history = messages.filter(m => m.id !== 'initial' && m.role !== 'system')
    const apiHistory = [...history, contextMessage].slice(-AI_CONFIG.contextWindow)

    callGeminiStream(apiHistory, assistantMessageId)
  }

  const clearChat = () => {
    if (confirm('Erase current conversation memory?')) {
      initializeDefaultMessage()
    }
  }

  return (
    <ChatContext.Provider value={{ messages, isTyping, sendMessage, sendContext, clearChat }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
}
