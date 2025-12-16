import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import TicketTable from './pages/TicketTable'
import TicketDetail from './pages/TicketDetail'
import CreateTicket from './pages/CreateTicket'
import AdminDashboard from './pages/AdminDashboard'
import Layout from './components/Layout'
import LoadingSpinner from './components/LoadingSpinner'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  
  if (loading) {
    return <LoadingSpinner />
  }
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth()
  
  if (loading) {
    return <LoadingSpinner />
  }
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (!isAdmin()) {
    return <Navigate to="/tickets" replace />
  }
  
  return children
}

// Public Route Component (redirect if logged in)
const PublicRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth()
  
  if (loading) {
    return <LoadingSpinner />
  }
  
  if (user) {
    // Redirect admin to dashboard, user to tickets
    return <Navigate to={isAdmin() ? "/admin/dashboard" : "/tickets"} replace />
  }
  
  return children
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />
      
      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/tickets" replace />} />
        <Route path="tickets" element={<TicketTable />} />
        <Route path="tickets/:id" element={<TicketDetail />} />
        <Route path="tickets/create" element={<CreateTicket />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <AdminRoute>
          <Layout />
        </AdminRoute>
      }>
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>
      
      {/* Catch all - redirect to tickets */}
      <Route path="*" element={<Navigate to="/tickets" replace />} />
    </Routes>
  )
}

export default App
