import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Profile from './pages/Profil'
import Login from './pages/Login'
import Register from './pages/Registry'
import ProtectedRoute from './components/ProtectedRoute'
import type { User } from './types/Index'

export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogout = () => {
    setLoggedIn(false);
    setCurrentUser(null);

  }

  return (
    <Routes>
      <Route path="/" element={<Layout loggedIn={loggedIn} onLogout={handleLogout} />}>
        <Route index element={loggedIn ? <Navigate to="/home" /> : <Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />        <Route path="login" element={<Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser}/>} />
        <Route path="register" element={<Register setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />

        <Route path="home" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="suche" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Search />
          </ProtectedRoute>
        } />

        <Route path="profil" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Profile currentUser={currentUser} setCurrentUser={setCurrentUser}/>
          </ProtectedRoute>
        } />

      </Route>
    </Routes>
  )
}