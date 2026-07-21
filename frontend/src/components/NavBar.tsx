import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo-klein_transparent.png";
import { useChatContext } from "../context/ChatContext";

interface User {
  role: string;
  profilePicture?: string;
  firstName?: string;
  username?: string;
}

interface Props {
  loggedIn: boolean;
  currentUser: User | null;
  onLogout: () => void;
}

export default function NavBar({ loggedIn, currentUser, onLogout }: Props) {

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [requestsOpen, setRequestsOpen] = useState(false);
  const [listingsOpen, setListingsOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const requestsRef = useRef<HTMLDivElement>(null);
  const listingsRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const { conversations } = useChatContext();
  const totalUnread = conversations?.reduce((sum, c) => sum + c.unreadCount, 0) ?? 0;

  const handleLogout = () => {
    onLogout();
    setOpen(false);
    setProfileOpen(false);
    navigate("/login");
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      
      const target = e.target as Node;

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }

      if (requestsRef.current && !requestsRef.current.contains(target)) {
        setRequestsOpen(false);
      }

      if (listingsRef.current && !listingsRef.current.contains(target)) {
        setListingsOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    }; }, []);

  return (
    <header className="navbar">


      {/* Logo */}
      <NavLink to="/home" className="navbar__brand">
        <img src={logo} alt="Logo" className="navbar__logo"
        />
        <span className="navbar__brand-text">
          PetStay
        </span>
      </NavLink>

      {loggedIn && currentUser?.role === "ADMIN" && (
        <NavLink
          to="/admin"
          className="navbar__link navbar__admin-badge"
        >
          Admin
        </NavLink>
      )}

      {loggedIn && (
        <button className="navbar__toggle"
          onClick={() => setOpen(!open)}
        >
          Menü
        </button>
      )}

      {loggedIn && (
        <nav className={open ? "navbar__nav menu-open" : "navbar__nav"}
        >
          <NavLink
            to="/messages"
            className="navbar__link navbar__messages-link"
            onClick={() => setOpen(false)}
          >
            Nachrichten
            {totalUnread > 0 && (
              <span className="navbar__unread-badge">{totalUnread}</span>
            )}
          </NavLink>

          <div
            className="navbar__profile"
            ref={requestsRef}
          >
            <button
              className="navbar__link navbar__dropdown-btn"
              onClick={() => {
                setRequestsOpen(!requestsOpen);
                setListingsOpen(false);
                setProfileOpen(false);
              }}
            >
              Anfragen ▾
            </button>

            {requestsOpen && (
              <div className="navbar__dropdown">
                <NavLink
                  to="/sent-bookings"
                  className="navbar__dropdown-item"
                  onClick={() => setRequestsOpen(false)}
                >
                  Gesendete
                </NavLink>
                <NavLink
                  to="/received-bookings"
                  className="navbar__dropdown-item"
                  onClick={() => setRequestsOpen(false)}
                >
                  Erhaltene
                </NavLink>
              </div>
            )}
          </div>

          <div
            className="navbar__profile"
            ref={listingsRef}
          >
            <button
              className="navbar__link navbar__dropdown-btn"
              onClick={() => {
                setListingsOpen(!listingsOpen);
                setRequestsOpen(false);
                setProfileOpen(false);
              }}
            >
              Anzeigen ▾
            </button>

            {listingsOpen && (
              <div className="navbar__dropdown">
                <NavLink
                  to="/listing"
                  className="navbar__dropdown-item"
                  onClick={() => setListingsOpen(false)}
                >
                  Aufgeben
                </NavLink>
                <NavLink
                  to="/myListings"
                  className="navbar__dropdown-item"
                  onClick={() => setListingsOpen(false)}
                >
                  Verwalten
                </NavLink>
              </div>

            )}

          </div>

          <NavLink
            to="/suche"
            className="navbar__link navbar__search-icon"
            title="Suche"
            onClick={() => setOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line
                x1="21"
                y1="21"
                x2="16.65"
                y2="16.65"
              />
            </svg>

          </NavLink>

          <div
            className="navbar__profile"
            ref={profileRef}
          >

            <button
              className="navbar__avatar-btn"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setRequestsOpen(false);
                setListingsOpen(false);
              }}
            >

              {currentUser?.profilePicture ? (
                <img
                  src={currentUser.profilePicture}
                  alt="Profil"
                  className="navbar__avatar-img"
                />
                ) : (
                <div className="navbar__avatar-placeholder">
                  {
                    currentUser?.firstName?.[0]?.toUpperCase()
                    ||
                    currentUser?.username?.[0]?.toUpperCase()
                    ||
                    "👤"
                  }
                </div>
              )}
            </button>

            {profileOpen && (
              <div className="navbar__dropdown">
                <NavLink
                  to="/profil"
                  className="navbar__dropdown-item"
                  onClick={() => setProfileOpen(false)}
                >
                  👤 Profil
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