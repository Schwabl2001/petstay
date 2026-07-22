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
import { ChatProvider } from './context/ChatContext'


export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setAuthChecked(true);
      return;
    }

    fetch('http://localhost:8080/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 403) {
          throw new Error('DISABLED');
        }
        if (!res.ok) throw new Error('INVALID');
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
          profilePicture: authDTO.profilePicture || ''
        });
        setLoggedIn(true);
      })
      .catch((err) => {
        localStorage.removeItem('token');
        if (err instanceof Error && err.message === 'DISABLED') {
          setAuthMessage('Dein Account wurde gesperrt.');
        }
      })
      .finally(() => setAuthChecked(true));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
    setCurrentUser(null);
  }

  if (!authChecked) {
    return <div className="page container">Lädt …</div>;
  }

  return (
    <ChatProvider userId={currentUser ? Number(currentUser.id) : null}>
      <Routes>
        <Route path="/" element={<Layout loggedIn={loggedIn} currentUser={currentUser} onLogout={handleLogout} />}>
          <Route index element={loggedIn ? <Navigate to="/home" /> : <Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} initialMessage={authMessage} />} />
          <Route path="login" element={<Login setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} initialMessage={authMessage} />} />
          <Route path="register" element={<Register setLoggedIn={setLoggedIn} setCurrentUser={setCurrentUser} />} />

          <Route path="home" element={
            <ProtectedRoute loggedIn={loggedIn}>
              <Home currentUser={currentUser} />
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
              <AdminPanel currentUser={currentUser} />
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
    </ChatProvider>
  )
}