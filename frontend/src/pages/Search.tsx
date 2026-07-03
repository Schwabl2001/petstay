import { useState, useEffect } from "react";
import { mockBreeds } from "../data/mockBreeds";
import { fetchBreeds, fetchAllListings } from "../services/api";
import ListingCard from "../components/ListingCard";

export default function Search() {

  const [tierart, setTierart] = useState("");
  const [rasse, setRasse] = useState("");
  const [ort, setOrt] = useState("");

  const [alleListings, setAlleListings] = useState<any[]>([]);
  const [ergebnisse, setErgebnisse] = useState<any[]>([]);
  const [verfuegbareRassen, setVerfuegbareRassen] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function ladeListings() {
      setLoading(true);
      const daten = await fetchAllListings();
      setAlleListings(daten);
      setErgebnisse(daten);
      setLoading(false);
    }
    ladeListings();
  }, []);

  useEffect(() => {
    if (tierart === "") {
      setVerfuegbareRassen([]);
      setRasse("");
      return;
    }
    async function ladeRassen() {
      const rassenVomBackend = await fetchBreeds(tierart);
      if (rassenVomBackend.length > 0) {
        setVerfuegbareRassen(rassenVomBackend);
      } else {
        setVerfuegbareRassen(mockBreeds[tierart] || []);
      }
    }
    ladeRassen();
    setRasse("");
  }, [tierart]);

  function handleFilter() {
    if (tierart === "" && rasse === "" && ort === "") {
      setErgebnisse(alleListings);
      return;
    }

    const gefiltert = alleListings.filter((listing) => {
      const passtTierart = tierart === "" ||
        listing.petType?.type?.toLowerCase() === tierart.toLowerCase();

      const passtOrt = ort === "" ||
        listing.location?.toLowerCase().includes(ort.toLowerCase());

      return passtTierart && passtOrt;
    });

    setErgebnisse(gefiltert);
  }

  function handleFilterZuruecksetzen() {
    setTierart("");
    setRasse("");
    setOrt("");
    setErgebnisse(alleListings);
  }

  return (
    <div className="page container">

      <h1>Anzeigen durchsuchen</h1>

      <div className="card" style={{ marginBottom: "2rem" }}>

        <h3>Filter</h3>

        <div className="field">
          <label>Tierart</label>
          <select className="input" value={tierart} onChange={(e) => setTierart(e.target.value)}>
            <option value="">Alle</option>
            <option value="Hund">Hund</option>
            <option value="Katze">Katze</option>
            <option value="Kaninchen">Kaninchen</option>
            <option value="Meerschweinchen">Meerschweinchen</option>
            <option value="Vogel">Vogel</option>
            <option value="Fisch">Fisch</option>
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
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Ort</label>
          <input
            className="input"
            placeholder="Wien"
            value={ort}
            onChange={(e) => setOrt(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="btn btn-primary btn-block" onClick={handleFilter}>
            Filtern
          </button>
          <button className="btn btn-outline" onClick={handleFilterZuruecksetzen}>
            Zurücksetzen
          </button>
        </div>

      </div>

      <h3>Ergebnisse</h3>

      {loading ? (
        <p className="text-muted">Lädt...</p>
      ) : (
        <>
          <p className="text-muted">{ergebnisse.length} Anzeigen gefunden</p>
          <div className="grid grid-2">
            {ergebnisse.length === 0 ? (
              <p className="text-muted">Keine Anzeigen gefunden.</p>
            ) : (
              ergebnisse.map((listing) => (
                <ListingCard key={listing.listingId} listing={listing} />
              ))
            )}
          </div>
        </>
      )}

    </div>
  );
}