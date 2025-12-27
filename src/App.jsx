import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './auth/Login'
import Signup from './auth/Signup'
import Dashboard from './pages/Dashboard'
import ChangePassword from './pages/ChangePassword'
import ProtectedRoute from './components/ProtectedRoute'
import CreateEntry from './pages/CreateEntry'
import Entry from './pages/ViewEntry'

function App() {
  return (
    <BrowserRouter>
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateEntry />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/entry/:id" element={<Entry />} />
      </Route>

    </Routes>
  
  </BrowserRouter>
  )
}

export default App
