import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from './Footer'
import './layout.css'

interface Props {
  loggedIn: boolean;
  onLogout: () => void;
}

export default function Layout({ loggedIn, onLogout }: Props) {
  return (
    <div className="app-shell">
      <NavBar loggedIn={loggedIn} onLogout={onLogout}/>
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}