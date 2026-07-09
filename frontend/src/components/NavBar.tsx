import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo-klein_transparent.png";

interface User {
  role: string,
}

interface Props {
  loggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

export default function NavBar({ loggedIn, currentUser, onLogout }: Props) {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    setOpen(false);
    navigate("/login");
  }

  return (
    <header className="navbar">
      <NavLink to="/home" className="navbar__link">
        <img src={logo} alt="Logo" className="navbar__logo" />
      </NavLink>

      {loggedIn && currentUser?.role === "ADMIN" && (
        <NavLink to="/admin" className="navbar__link">
          Admin
        </NavLink>
      )}

      {loggedIn && (
        <button className="navbar__toggle" onClick={() => setOpen(!open)}>
          Menü
        </button>
      )}

      {loggedIn && (
        <nav className={open ? "navbar__nav menu-open" : "navbar__nav"}>
          <NavLink to="/sent-bookings" className="navbar__link">
            Meine Anfragen
          </NavLink>
          <NavLink to="/received-bookings" className="navbar__link">
            Erhaltene Anfragen
          </NavLink>
          <NavLink to="/messages" className="navbar__link">
            Nachrichten
          </NavLink>
          <NavLink to="/myListings" className="navbar__link">
            Eigene Anzeigen
          </NavLink>
          <NavLink to="/suche" className="navbar__link">
            Suche
          </NavLink>
          <NavLink to="/profil" className="navbar__link">
            Profil
          </NavLink>
          <button onClick={handleLogout} className="navbar__link navbar__logout-btn">
            Abmelden
          </button>
        </nav>
      )}
    </header>
  );
}