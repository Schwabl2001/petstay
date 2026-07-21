import { useState, useEffect } from "react";
import { fetchBreedsByPetType } from "../services/api";
import ListingCard from "../components/ListingCard";
import type { Listing, User } from "../types/Index";
import type { District } from "../types/Index";
import "./Pages.css";

interface Props {
  currentUser: User | null;
}

type BookingFeedback = { status: "sending" | "success" | "error"; message?: string };

export default function Search({ currentUser }: Props) {

  const [tierart, setTierart] = useState("");
  const [petTypes, setPetTypes] = useState<{ petTypeId: number, type: string }[]>([]);
  const [rasse, setRasse] = useState("");
  const [ort, setOrt] = useState("");
  const [ergebnisse, setErgebnisse] = useState<Listing[]>([]);
  const [verfuegbareRassen, setVerfuegbareRassen] = useState<{ breedId: number, name: string }[]>([]);
  const [bookedListings, setBookedListings] = useState<number[]>([]);
  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndDate, setFilterEndDate] = useState("");
  const [districts, setDistricts] = useState<District[]>([]);
  const [bookingFeedback, setBookingFeedback] = useState<BookingFeedback | null>(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/listings", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data =>
        setErgebnisse(data))
      .catch(err => console.error("Listings konnten nicht geladen werden", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:8080/api/pettype", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setPetTypes(data))
      .catch(err => console.error("Tierarten konnten nicht geladen werden", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:8080/api/district", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setDistricts(data))
      .catch(err => console.error("Bezirke konnten nicht geladen werden", err));
  }, []);

  useEffect(() => {
    if (tierart === "") {
      setVerfuegbareRassen([]);
      return;
    }

    const pt = petTypes.find(p => p.type === tierart);
    if (pt) {
      fetchBreedsByPetType(pt.petTypeId)
        .then(data => setVerfuegbareRassen(data));
    }
    setRasse("");
  }, [tierart, petTypes]);

  useEffect(() => {
    if (!currentUser) return;

    fetch(`http://localhost:8080/api/bookings/sent/${currentUser.id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then((sent: { listing: { listingId: number } }[]) => {
        setBookedListings(sent.map(b => b.listing.listingId));
      })
      .catch(err => console.error("Eigene Anfragen konnten nicht geladen werden", err));
  }, [currentUser]);


  async function handleBook(listingId: number) {
    if (!currentUser) return;

    const listing = ergebnisse.find(l => l.listingId === listingId);
    if (!listing) return;

    setBookingFeedback({ status: "sending" });

    try {
      const response = await fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          requesterId: Number(currentUser.id),
          listingId: listingId,
          startDate: listing.startDate,
          endDate: listing.endDate,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(text || "Anfrage konnte nicht gesendet werden.");
      }

      setBookedListings(prev => [...prev, listingId]);
      setBookingFeedback({ status: "success" });
      setTimeout(() => setBookingFeedback(null), 2200);
    } catch (err) {
      console.error(err);
      setBookingFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Fehler beim Senden der Anfrage.",
      });
    }
  }


  async function handleFilter() {
    const params = new URLSearchParams();
    if (tierart !== "") {
      const pt = petTypes.find(p => p.type === tierart);
      if (pt) params.append("petTypeId", String(pt.petTypeId));
    }
    if (rasse !== "") {
      const b = verfuegbareRassen.find(r => r.name === rasse);
      if (b) params.append("breedId", String(b.breedId));
    }
    if (ort !== "") params.append("districtId", ort);
    if (filterStartDate !== "") params.append("startDate", filterStartDate);
    if (filterEndDate !== "") params.append("endDate", filterEndDate);

    fetch(`http://localhost:8080/api/listings/filter?${params.toString()}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setErgebnisse(data))
      .catch(err => console.error("Filter Fehler", err));
  }


  return (
    <div className="page container">

      <div className="search-page__header">
        <h1>Anzeigen durchsuchen</h1>
        <p className="text-muted">Finde die passende Betreuung für dein Tier.</p>
      </div>

      <div className="search-layout">

        <aside className="search-filters">
          <div className="card search-filters__card">
            <h3 className="search-filters__title">Filter</h3>

            <div className="field">
              <label>Tierart</label>
              <select
                className="input"
                value={tierart}
                onChange={(e) => setTierart(e.target.value)}
              >
                <option value="">Alle Tierarten</option>
                {petTypes.map(pt => (
                  <option key={pt.petTypeId} value={pt.type}>{pt.type}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Rasse</label>
              <select
                className="input"
                value={rasse}
                onChange={(e) => setRasse(e.target.value)}
                disabled={tierart === ""}
              >
                <option value="">
                  {tierart === "" ? "Erst Tierart wählen" : "Alle Rassen"}
                </option>
                {verfuegbareRassen.map((r) => (
                  <option key={r.breedId} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Wiener Bezirk</label>
              <select className="input" value={ort}
                onChange={(e) => setOrt(e.target.value)}>
                <option value="">Alle Bezirke</option>
                {districts.map(d => (
                  <option key={d.districtId} value={`${d.number}. Bezirk - ${d.name}`}>
                    {d.number}. Bezirk - {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Zeitraum von</label>
              <input
                type="date"
                className="input"
                value={filterStartDate}
                onChange={(e) => setFilterStartDate(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Zeitraum bis</label>
              <input
                type="date"
                className="input"
                value={filterEndDate}
                onChange={(e) => setFilterEndDate(e.target.value)}
              />
            </div>

            <button className="btn btn-primary btn-block" onClick={handleFilter}>
              Filtern
            </button>
          </div>
        </aside>

        <div className="search-results">
          {(() => {
            const sichtbareErgebnisse = ergebnisse.filter(
              (l) => !bookedListings.includes(l.listingId)
            );

            return (
              <>
                <p className="search-results__meta text-muted">
                  {sichtbareErgebnisse.length} Anzeigen gefunden
                </p>

                {sichtbareErgebnisse.length === 0 ? (
                  <div className="card search-results__empty">
                    Keine Anzeigen gefunden – versuch's mit anderen Filtern.
                  </div>
                ) : (
                  <div className="grid grid-2">
                    {sichtbareErgebnisse.map((listing) => (
                      <ListingCard
                        key={listing.listingId}
                        listing={listing}
                        currentUser={currentUser}
                        onBook={handleBook}
                        isBooked={bookedListings.includes(listing.listingId)}
                      />
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </div>

      </div>

      {bookingFeedback && (
        <div
          className="booking-feedback-overlay"
          onClick={() => {
            if (bookingFeedback.status !== "sending") setBookingFeedback(null);
          }}
        >
          <div className="card booking-feedback-card" onClick={(e) => e.stopPropagation()}>
            {bookingFeedback.status === "sending" && (
              <>
                <div className="booking-feedback-spinner" aria-hidden="true" />
                <p>Anfrage wird gesendet …</p>
              </>
            )}

            {bookingFeedback.status === "success" && (
              <>
                <svg className="create-listing__checkmark" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle className="create-listing__checkmark-circle" cx="34" cy="34" r="30" />
                  <path className="create-listing__checkmark-check" d="M20 34.5L29 43.5L48 24.5" />
                </svg>
                <h3>Buchungsanfrage gesendet!</h3>
                <p className="text-muted">Der Anbieter wird benachrichtigt und meldet sich bei dir.</p>
              </>
            )}

            {bookingFeedback.status === "error" && (
              <>
                <div className="booking-feedback-error-icon" aria-hidden="true">⚠️</div>
                <h3>Das hat nicht geklappt</h3>
                <p className="text-muted">{bookingFeedback.message}</p>
                <button className="btn btn-outline" onClick={() => setBookingFeedback(null)}>
                  Schließen
                </button>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}