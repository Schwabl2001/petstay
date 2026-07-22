import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Listing, User } from "../types/Index";
import { useChatContext } from "../context/ChatContext";
import "./Pages.css";

interface Props {
  currentUser: User | null;
}

interface BookingSummary {
  bookingRequestId: number;
  bookingStatus: string;
}

function authHeaders(): HeadersInit {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Lädt automatisch ALLE Bilder aus src/assets/hero-photos/ — einfach eine neue
// Datei in den Ordner legen, kein Code-/Import-Änderung nötig, taucht beim
// nächsten Neuladen automatisch in der Diashow auf. Reihenfolge = alphabetisch
// nach Dateiname (z.B. 01-dog.jpg, 02-cat.jpg, ... für eine bestimmte Reihenfolge).
const heroPhotoModules = import.meta.glob("../assets/hero-photos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const HERO_PHOTOS = Object.values(heroPhotoModules) as string[];

export default function Home({ currentUser }: Props) {
  const { conversations } = useChatContext();
  const unreadCount = conversations?.reduce((sum, c) => sum + c.unreadCount, 0) ?? 0;

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const [pendingCount, setPendingCount] = useState<number | null>(null);
  const [myListingsSummary, setMyListingsSummary] = useState<{ active: number; total: number } | null>(null);

  useEffect(() => {
    if (!currentUser) return;
    fetch(`http://localhost:8080/api/bookings/received/${currentUser.id}`, { headers: authHeaders() })
      .then((res) => res.json())
      .then((data: BookingSummary[]) => {
        setPendingCount(data.filter((b) => b.bookingStatus === "PENDING").length);
      })
      .catch(() => setPendingCount(0));
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    fetch(`http://localhost:8080/api/listings/user/${currentUser.id}`, { headers: authHeaders() })
      .then((res) => res.json())
      .then((data: Listing[]) => {
        setMyListingsSummary({
          active: data.filter((l) => l.active && !l.closed).length,
          total: data.length,
        });
      })
      .catch(() => setMyListingsSummary({ active: 0, total: 0 }));
  }, [currentUser]);

  useEffect(() => {
    if (HERO_PHOTOS.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % HERO_PHOTOS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const statsLoaded = pendingCount !== null && myListingsSummary !== null;
  const isNewUser =
    statsLoaded && unreadCount === 0 && pendingCount === 0 && myListingsSummary!.total === 0;

  const firstName = currentUser?.firstName || currentUser?.name || "";

  return (
    <div className="page home-page">

      {/* ---------- Hero: Foto + Gruß als eine Einheit ---------- */}
      <div
        className="home-hero-band"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {HERO_PHOTOS.map((src, i) => {
          const isActive = i === slideIndex;
          return (
            <div
              key={src}
              className={`home-hero-band__slide ${isActive ? "home-hero-band__slide--active" : ""}`}
            >
              <img src={src} alt="Tierbetreuung bei PetStay" className="home-hero-band__image" />
            </div>
          );
        })}

        <div className="home-hero-band__overlay" />

        <div className="home-hero-band__content container">
          <h1>{firstName ? `Willkommen zurück, ${firstName}!` : "Willkommen bei PetStay"}</h1>
          <p>Hier ist dein Überblick — offene Anfragen, Nachrichten und was gerade in deiner Umgebung los ist.</p>
        </div>

        {HERO_PHOTOS.length > 1 && (
          <div className="home-hero-band__dots">
            {HERO_PHOTOS.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`home-hero-band__dot ${i === slideIndex ? "home-hero-band__dot--active" : ""}`}
                onClick={() => setSlideIndex(i)}
                aria-label={`Bild ${i + 1} anzeigen`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Statusleiste, schiebt sich bewusst ins Hero-Bild ---------- */}
      <div className="container">
        <div className="card home-status-bar">
          {statsLoaded && isNewUser ? (
            <div className="home-status-bar__empty">
              <span className="home-status-bar__empty-icon" aria-hidden="true">🐾</span>
              <p>Noch ist hier nichts los — leg direkt los und entdecke PetStay!</p>
            </div>
          ) : (
            <div className="home-status-bar__stats">
              <Link to="/messages" className="home-status-bar__stat">
                <span className="home-status-bar__stat-icon" aria-hidden="true">📩</span>
                <span className="home-status-bar__stat-value">{unreadCount}</span>
                <span className="home-status-bar__stat-label">
                  {unreadCount === 1 ? "ungelesene Nachricht" : "ungelesene Nachrichten"}
                </span>
              </Link>

              <Link to="/received-bookings" className="home-status-bar__stat">
                <span className="home-status-bar__stat-icon" aria-hidden="true">🔔</span>
                <span className="home-status-bar__stat-value">{pendingCount ?? "–"}</span>
                <span className="home-status-bar__stat-label">
                  offene {pendingCount === 1 ? "Anfrage" : "Anfragen"}
                </span>
              </Link>

              <Link to="/myListings" className="home-status-bar__stat">
                <span className="home-status-bar__stat-icon" aria-hidden="true">🐾</span>
                <span className="home-status-bar__stat-value">
                  {myListingsSummary ? `${myListingsSummary.active}/${myListingsSummary.total}` : "–"}
                </span>
                <span className="home-status-bar__stat-label">eigene Anzeigen aktiv</span>
              </Link>
            </div>
          )}

          <div className="home-status-bar__actions">
            <Link to="/suche" className="btn btn-primary">Suche starten</Link>
            <Link to="/listing" className="btn btn-outline">Anzeige aufgeben</Link>
          </div>
        </div>
      </div>

      {/* ---------- Kurzerklärung als 3 Karten ---------- */}
      <section className="container home-explainer">
        <h2>So funktioniert PetStay</h2>

        <div className="home-explainer__grid">
          <div className="home-explainer__card">
            <span className="home-explainer__number">1</span>
            <span className="home-explainer__icon home-explainer__icon--find" aria-hidden="true">🐾</span>
            <h3>Betreuung finden</h3>
            <p>Durchsuche Anzeigen und finde den passenden Sitter für dein Tier.</p>
          </div>

          <div className="home-explainer__card">
            <span className="home-explainer__number">2</span>
            <span className="home-explainer__icon home-explainer__icon--offer" aria-hidden="true">🏡</span>
            <h3>Betreuung anbieten</h3>
            <p>Erstelle eigene Anzeigen und unterstütze andere Tierbesitzer.</p>
          </div>

          <div className="home-explainer__card">
            <span className="home-explainer__number">3</span>
            <span className="home-explainer__icon home-explainer__icon--chat" aria-hidden="true">💬</span>
            <h3>Direkt kommunizieren</h3>
            <p>Besprich alle Details direkt über den integrierten Chat.</p>
          </div>
        </div>
      </section>

    </div>
  );
}