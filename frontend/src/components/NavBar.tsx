import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo-klein_transparent.png";

interface User {
  role: string;
  profileImageUrl?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
}

interface Props {
  loggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

export default function NavBar({ loggedIn, currentUser, onLogout }: Props) {

  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    setOpen(false);
    setDropdownOpen(false);
    navigate("/login");
  };

  // Dropdown schließen wenn man außerhalb klickt
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
          <NavLink to="/message" className="navbar__link" onClick={() => setOpen(false)}>
            Nachrichten
          </NavLink>
          <NavLink to="/myListings" className="navbar__link" onClick={() => setOpen(false)}>
            Eigene Anzeigen
          </NavLink>
          <NavLink to="/suche" className="navbar__link" onClick={() => setOpen(false)}>
            Suche
          </NavLink>

          {/* Profilbild mit Dropdown */}
          <div className="navbar__profile" ref={dropdownRef}>
            <button
              className="navbar__avatar-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {currentUser?.profileImageUrl ? (
                <img
                  src={currentUser.profileImageUrl}
                  alt="Profil"
                  className="navbar__avatar-img"
                />
              ) : (
                <div className="navbar__avatar-placeholder">
                  {currentUser?.firstName?.[0] || currentUser?.username?.[0] || "👤"}
                </div>
              )}
            </button>

            {dropdownOpen && (
              <div className="navbar__dropdown">
                <NavLink
                  to="/profil"
                  className="navbar__dropdown-item"
                  onClick={() => setDropdownOpen(false)}
                >
                  Profil
                </NavLink>
                <button
                  className="navbar__dropdown-item navbar__dropdown-item--danger"
                  onClick={handleLogout}
                >
                  Abmelden
                </button>
              </div>
            )}
          </div>

        </nav>
      )}
    </header>
  );
}