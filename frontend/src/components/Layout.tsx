import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from './Footer'
import './layout.css'

interface Props {
  loggedIn: boolean;
}

export default function Layout({ loggedIn }: Props) {
  return (
    <div className="app-shell">
      <NavBar loggedIn={loggedIn} />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}