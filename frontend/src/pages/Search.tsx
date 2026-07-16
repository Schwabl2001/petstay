import { useState, useEffect } from "react";
import { fetchBreedsByPetType } from "../services/api";
import ListingCard from "../components/ListingCard";
import type { Listing, User } from "../types/Index";
import type { District } from "../types/Index";
import "./Search.css";

interface Props {
  currentUser: User | null;
}



export default function Search({ currentUser }: Props) {

  const [tierart, setTierart] = useState("");
  const [petTypes, setPetTypes] = useState<{ petTypeId: number, type: string }[]>([]);
  const [rasse, setRasse] = useState("");
  const [ort, setOrt] = useState("");
  const [ergebnisse, setErgebnisse] = useState<Listing[]>([]); //Liste von Liste. Startwert leere Liste.
  const [verfuegbareRassen, setVerfuegbareRassen] = useState<{ breedId: number, name: string }[]>([]);
  const [bookedListings, setBookedListings] = useState<number[]>([]);
  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndDate, setFilterEndDate] = useState("");
  const [districts, setDistricts] = useState<District[]>([]);

  // 1. Listings vom Backend laden (bei Start)
  useEffect(() => {
    fetch("http://localhost:8080/api/listings", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data =>
        setErgebnisse(data))
      .catch(err => console.error("Listings konnten nicht geladen werden", err));
  }, []);

  //Tierarten aus Backend holen
  useEffect(() => {
    fetch("http://localhost:8080/api/pettype", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setPetTypes(data))
      .catch(err => console.error("Tierarten konnten nicht geladen werden", err));
  }, []);

  // Bezirke aus Backend holen
  useEffect(() => {
    fetch("http://localhost:8080/api/district", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setDistricts(data))
      .catch(err => console.error("Bezirke konnten nicht geladen werden", err));
  }, []);

  //Rassen laden, wenn Tierart sich ändert.
  useEffect(() => {
    if (tierart === "") {
      setVerfuegbareRassen([]);
      return;
    }

    // petTypeId aus den PetTypes herausfinden
    const pt = petTypes.find(p => p.type === tierart);
    if (pt) {
      fetchBreedsByPetType(pt.petTypeId)
        .then(data => setVerfuegbareRassen(data));
    }
    setRasse("");
  }, [tierart, petTypes]);


  async function handleBook(listingId: number) {
    if (!currentUser) return;

    const listing = ergebnisse.find(l => l.listingId === listingId);
    if (!listing) return;

    try {
      await fetch("http://localhost:8080/api/bookings", {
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
      setBookedListings(prev => [...prev, listingId]);
      alert("Buchungsanfrage erfolgreich gesendet!");
    } catch (err) {
      console.error(err);
      alert("Fehler beim Senden der Anfrage.");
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
          <p className="search-results__meta text-muted">{ergebnisse.length} Anzeigen gefunden</p>

          {ergebnisse.length === 0 ? (
            <div className="card search-results__empty">
              Keine Anzeigen gefunden – versuch's mit anderen Filtern.
            </div>
          ) : (
            <div className="grid grid-2">
              {ergebnisse.map((listing) => (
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
        </div>

      </div>

    </div>
  );
}