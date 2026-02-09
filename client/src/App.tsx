import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { BlankPage } from "./pages/BlankPage"
import { Home } from "./pages/Home"
import { Onboarding } from "./pages/Onboarding"
import { Chat } from "./pages/Chat"
import { Progress } from "./pages/Progress"
import { QuitPlan } from "./pages/QuitPlan"
import { HealthInsights } from "./pages/HealthInsights"
import { Settings } from "./pages/Settings"
import { Milestones } from "./pages/Milestones"

function App() {
  return (
  <AuthProvider>
    <ThemeProvider defaultTheme="light" storageKey="ui-theme">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Home />} />
            <Route path="chat" element={<Chat />} />
            <Route path="progress" element={<Progress />} />
            <Route path="quit-plan" element={<QuitPlan />} />
            <Route path="health-insights" element={<HealthInsights />} />
            <Route path="settings" element={<Settings />} />
            <Route path="milestones" element={<Milestones />} />
          </Route>
          <Route path="*" element={<BlankPage />} />
        </Routes>
      </Router>
      <Toaster />
    </ThemeProvider>
  </AuthProvider>
  )
}

export default App