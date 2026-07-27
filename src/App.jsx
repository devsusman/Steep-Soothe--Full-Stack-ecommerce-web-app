// src/App.jsx
import { useAuth } from './hooks/useAuth'
import AppRoutes from './routes/AppRoutes'

function App() {
  // Initialize auth state listener - only once
  useAuth()
  
  return <AppRoutes />
}

export default App