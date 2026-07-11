import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import Dashboard from './Dashboard'
import Login from './Login'
import Landing from './Landing'
import OrganizationProfile from './OrganizationProfile'
import AIMatching from './AIMatching'
import ProposalGenerator from './ProposalGenerator'
import ImpactAnalytics from './ImpactAnalytics'
import ResultsFeedback from './ResultsFeedback'

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  return isAuthenticated ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/profile" element={
          <ProtectedRoute>
            <DashboardLayout>
              <OrganizationProfile />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/ai-matching" element={
          <ProtectedRoute>
            <DashboardLayout>
              <AIMatching />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/proposal" element={
          <ProtectedRoute>
            <DashboardLayout>
              <ProposalGenerator />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/impact" element={
          <ProtectedRoute>
            <DashboardLayout>
              <ImpactAnalytics />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/results" element={
          <ProtectedRoute>
            <DashboardLayout>
              <ResultsFeedback />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <DashboardLayout>
              <div className="p-8">
                <h1 className="text-3xl font-bold text-white">Settings</h1>
                <p className="text-gray-400 mt-2">Coming soon...</p>
              </div>
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  )
}

export default App