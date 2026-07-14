import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Profile from './pages/Profil'
import Login from './pages/Login'
import Register from './pages/Registry'
import AdminPanel from './pages/AdminPanel'
import ProtectedRoute from './components/ProtectedRoute'
import type { User } from './types/Index'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import Kontakt from './pages/Kontakt'
import CreateListing from './pages/CreateListing'
import Messages from './pages/Messages'
import MyListings from './pages/MyListings'
import ReceivedBookings from './pages/ReceivedBooking'
import SentBookings from './pages/BookingRequest'
import UserProfile from './pages/UserProfile'


export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  // Solange die initiale Token-Prüfung noch läuft, wird noch nichts geroutet —
  // sonst würde ProtectedRoute kurz auf /login umleiten, bevor wir wissen,
  // ob der Token in localStorage noch gültig ist.
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setAuthChecked(true);
      return;
    }

    fetch('http://localhost:8080/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Token ungültig oder abgelaufen');
        return res.json();
      })
      .then((authDTO) => {
        setCurrentUser({
          id: String(authDTO.userId),
          name: authDTO.username,
          username: authDTO.username,
          firstName: authDTO.firstName || '',
          lastName: authDTO.lastName || '',
          email: authDTO.email,
          role: authDTO.userRole,
          status: 'ACTIVE',
        });
        setLoggedIn(true);
      })
      .catch(() => {
        // Token ist ungültig/abgelaufen -> aufräumen, User bleibt ausgeloggt
        localStorage.removeItem('token');
      })
      .finally(() => setAuthChecked(true));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
    setCurrentUser(null);
  }

  if (!authChecked) {
    // Kurzer Ladezustand, damit die Login-Seite nicht kurz aufblitzt,
    // während wir den Token noch prüfen.
    return <div className="page container">Lädt …</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<Layout loggedIn={loggedIn} currentUser={currentUser} onLogout={handleLogout} />}>
        <Route index element={loggedIn ? <Navigate to="/home" /> : <Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />        
        <Route path="login" element={<Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />
        <Route path="register" element={<Register setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />

        <Route path="home" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="messages" element={
        <ProtectedRoute loggedIn={loggedIn}>
          <Messages currentUser={currentUser} />
        </ProtectedRoute>
          } />

        <Route path="sent-bookings" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <SentBookings currentUser={currentUser} />
          </ProtectedRoute>
        } />

        <Route path="myListings" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <MyListings currentUser={currentUser} />
          </ProtectedRoute>
        } />

        <Route path="suche" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Search currentUser={currentUser} />
          </ProtectedRoute>
        } />

        <Route path="received-bookings" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <ReceivedBookings currentUser={currentUser} />
          </ProtectedRoute>
        } />

        <Route path="profil" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <Profile currentUser={currentUser} setCurrentUser={setCurrentUser} />
          </ProtectedRoute>
        } />

        <Route path="users/:userId" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <UserProfile />
          </ProtectedRoute>
        } />

        <Route path="admin" element={
          <ProtectedRoute loggedIn={loggedIn} currentUser={currentUser} requireAdmin={true}>
            <AdminPanel />
          </ProtectedRoute>
        } />

        <Route path="listing" element={
          <ProtectedRoute loggedIn={loggedIn}>
            <CreateListing currentUser={currentUser} />
          </ProtectedRoute>
        } />

        <Route path="impressum" element={<Impressum />} />
        <Route path="datenschutz" element={<Datenschutz />} />
        <Route path="kontakt" element={<Kontakt />} />

      </Route>
    </Routes>
  )
}