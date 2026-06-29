import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from './Footer'
import './layout.css'
import type { User } from '../types/Index';

interface Props {
  loggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Layout({ loggedIn, currentUser, onLogout }: Props) {
  return (
    <div className="app-shell">
      <NavBar loggedIn={loggedIn} currentUser={currentUser} onLogout={onLogout}/>
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}