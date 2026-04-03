import { Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { ThemeProvider } from '@/components/theme-provider'
import { AssessmentProvider } from '@/contexts/AssessmentContext'
import { EncryptionProvider } from '@/contexts/EncryptionContext'
import { GSAPProvider } from '@/contexts/GSAPContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { ChatProvider } from '@/contexts/ChatContext'

// Pages
import LandingPage from '@/pages/LandingPage'
import Dashboard from '@/pages/Dashboard'
import Assessment from '@/pages/Assessment'
import AssessmentResults from '@/pages/AssessmentResults'
import Exercises from '@/pages/Exercises'
import Journal from '@/pages/Journal'
import Resources from '@/pages/Resources'
import Settings from '@/pages/Settings'
import Profile from '@/pages/Profile'
import Chat from '@/pages/Chat'
import CrisisSupport from '@/pages/CrisisSupport'
import AuthPage from '@/pages/Auth'

// Layout
import Layout from '@/components/Layout'

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="svasthya-theme">
      <EncryptionProvider>
        <AuthProvider>
          <NotificationProvider>
            <ChatProvider>
              <AssessmentProvider>
                <GSAPProvider>
                  <div className="min-h-screen dark-gradient text-white selection:bg-secondary/30">
                    <Layout>
                      <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/assessment" element={<Assessment />} />
                        <Route path="/assessment/results" element={<AssessmentResults />} />
                        <Route path="/exercises" element={<Exercises />} />
                        <Route path="/journal" element={<Journal />} />
                        <Route path="/resources" element={<Resources />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/chat" element={<Chat />} />
                        <Route path="/crisis-support" element={<CrisisSupport />} />
                        <Route path="/auth" element={<AuthPage />} />
                      </Routes>
                    </Layout>
                    <Toaster />
                  </div>
                </GSAPProvider>
              </AssessmentProvider>
            </ChatProvider>
          </NotificationProvider>
        </AuthProvider>
      </EncryptionProvider>
    </ThemeProvider>
  )
}

export default App

