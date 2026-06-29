import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

interface Props {
  loggedIn: boolean;
  onLogout:() => void;
}

export default function NavBar({ loggedIn, onLogout }: Props) {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    setOpen(false);
    navigate("/login");
  }

  return (
    <header className="navbar">
      <img src={logo} alt="Logo" className="navbar__logo" />

      {loggedIn && (
        <button className="navbar__toggle" onClick={() => setOpen(!open)}>
          Menü
        </button>
      )}

      {loggedIn && (
        <nav className={open ? "navbar__nav menu-open" : "navbar__nav"}>
          <NavLink to="/home" className="navbar__link">
            Start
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