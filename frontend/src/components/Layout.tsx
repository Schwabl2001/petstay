import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from './Footer'
import './Components.css'
import type { User } from '../types/Index'
import logo from '../assets/logo-klein_transparent.png'

interface Props {
  loggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Layout({ loggedIn, currentUser, onLogout }: Props) {
  return (
    <div className="app-shell">
      <div
        className="background-logo"
        style={{ backgroundImage: `url(${logo})` }}
      />

      <NavBar 
        loggedIn={loggedIn} 
        currentUser={currentUser} 
        onLogout={onLogout}
      />

      <main className="app-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}