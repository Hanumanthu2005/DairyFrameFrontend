import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './auth/Login'
import Signup from './auth/Signup'
import Dashboard from './pages/Dashboard'
import ChangePassword from './pages/ChangePassword'
import ProtectedRoute from './components/ProtectedRoute'
import CreateEntry from './pages/CreateEntry'
import Entry from './pages/ViewEntry'
import Home from './pages/Home'
import AppHome from './pages/AppHome'
import Profile from './pages/Profile'
import CollectionEntries from './pages/CollectionEntries'

function App() {
  return (
    <BrowserRouter>
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppHome />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="entry/create" element={<CreateEntry />} />
          <Route path="change-password" element={<ChangePassword />} />
          <Route path="entry/:id" element={<Entry />} />
          <Route path='entry/update/:entryId' element={<CreateEntry />} />
          <Route path='profile' element={<Profile />} />
          <Route path="/app/collections/:collectionId" element={<CollectionEntries />} />
        </Route>
      </Route>

    </Routes>
  
  </BrowserRouter>
  )
}

export default App
