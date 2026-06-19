import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Profile from './pages/Profil'
import Login from './pages/Login'
import Register from './pages/Registry'
import CreateListing from './pages/CreateListing'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login />} />
        <Route path="home" element={<Home />} />
        <Route path="suche" element={<Search />} />
        <Route path="profil" element={<Profile />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="anzeige-aufgeben" element={<CreateListing />}>
        </Route>
    </Route>  
    </Routes>
  )
}