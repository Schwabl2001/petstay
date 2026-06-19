import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo-klein.png";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <img src={logo} alt="Logo" className="navbar__logo" />

      <button className="navbar__toggle" onClick={() => setOpen(!open)}>
        Menü
      </button>

      <nav className={open ? "navbar__nav menu-open" : "navbar__nav"}>
        <NavLink to="/" className="navbar__link">
          Start
        </NavLink>

        <NavLink to="/suche" className="navbar__link">
          Suche
        </NavLink>

        <NavLink to="/profil" className="navbar__link">
          Profil
        </NavLink>

        <Link to="/login" className="navbar__link">
          Login
        </Link>

        <Link to="/register" className="navbar__link">
          Registrieren
        </Link>
      </nav>
    </header>
  );
}