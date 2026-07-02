import { useState, useEffect } from "react";
import { mockBreeds } from "../data/mockBreeds";
import { fetchBreeds } from "../services/api";
import ListingCard from "../components/ListingCard";

export default function Search() {
  const [tierart, setTierart] = useState("");
  const [rasse, setRasse] = useState("");
  const [ort, setOrt] = useState("");
  const [ergebnisse, setErgebnisse] = useState([]); 
  const [verfuegbareRassen, setVerfuegbareRassen] = useState<string[]>([]);

  useEffect(() => {
    ladeAnzeigenVomBackend();
  }, []);

  useEffect(() => {
    if (tierart === "") {
      setVerfuegbareRassen([]);
      return;
    }

    async function ladeRassen() {
      const rassenVomBackend = await fetchBreeds(tierart);
      if (rassenVomBackend && rassenVomBackend.length > 0) {
        setVerfuegbareRassen(rassenVomBackend);
      } else {
        setVerfuegbareRassen(mockBreeds[tierart] || []);
      }
    }

    ladeRassen();
    setRasse("");
  }, [tierart]);

  async function ladeAnzeigenVomBackend(filterParams = "") {
    const token = localStorage.getItem("jwt_token");

    try {
      const response = await fetch(`http://localhost:8080/api/listings${filterParams}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        setErgebnisse(data);
      } else {
        console.error("Fehler beim Laden:", response.status);
        setErgebnisse([]); 
      }
    } catch (err) {
      console.error("Netzwerkfehler zum Backend:", err);
      setErgebnisse([]); 
    }
  }

  function handleFilter() {
    const params = new URLSearchParams();
    if (tierart) params.append("petType", tierart);
    if (rasse) params.append("breed", rasse);
    if (ort) params.append("location", ort);

    const filterQuery = params.toString() ? `?${params.toString()}` : "";
    ladeAnzeigenVomBackend(filterQuery);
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
            <option value="Kanninchen">Kanninchen</option>
            <option value="Meerschweinchen">Meerschweinchen</option>
            <option value="Vogel">Vogel</option>
            <option value="Fisch">Fisch</option>
          </select>
        </div>

        <div className="field">
          <label>Rasse</label>
          <select className="input" value={rasse} onChange={(e) => setRasse(e.target.value)} disabled={tierart === ""}>
            <option value="">{tierart === "" ? "Erst Tierart wählen" : "Alle Rassen"}</option>
            {verfuegbareRassen.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Ort</label>
          <input className="input" placeholder="Wien" value={ort} onChange={(e) => setOrt(e.target.value)} />
        </div>

        <button className="btn btn-primary btn-block" onClick={handleFilter}>Filtern</button>
      </div>

      <h3>Ergebnisse</h3>
      <p className="text-muted">{ergebnisse.length} Anzeigen gefunden</p>

      <div className="grid grid-2">
        {ergebnisse.map((listing) => (
          <ListingCard key={listing.listingId} listing={listing} />
        ))}
      </div>
    </div>
  );
}
