import { useState, useEffect } from "react";
import type { User } from "../types/Index";

interface PetType {
    petTypeId: number;
    type: string;
}

interface Props {
    currentUser: User | null;
}

export default function CreateListing({ currentUser }: Props)  {

    const [petTypes, setPetTypes] = useState<PetType[]>([]);
    const [petTypeId, setPetTypeId] = useState<number>(0);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [location, setLocation] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);


 // PetTypes Backend
    useEffect(() => {
        fetch("http://localhost:8080/api/pettype", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
        .then(res => res.json())
        .then(data => {
            setPetTypes(data);
            if (data.length > 0) setPetTypeId(data[0].petTypeId);
        })
        .catch(err => console.error("Tierarten konnten nicht geladen werden", err));
    }, []);



    async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
         console.log("currentUser.id:", currentUser?.id);

        if (!currentUser) {
            setError("Kein User eingeloggt.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/listing", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                    startDate,
                    endDate,
                    createdDate: new Date().toISOString().split("T")[0], // heutiges Datum
                    location,
                    isActive: true,
                    isClosed: false,
                    image: null,
                    ownerId: Number(currentUser.id),
                    petTypeId,
                }),
            });

            if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Anzeige konnte nicht erstellt werden");
            }

            setSuccess(true);

        } catch (err) {
            console.error(err);
            setError("Fehler beim Erstellen der Anzeige.");

               }
        }

    if (success) {
        return (
            <div className="page container">
                <div className="card">
                    <h2>Anzeige erfolgreich erstellt! </h2>
                </div>
            </div>
        );
    }

 



    return (
        <div className="page container">

            <h1>Anzeige aufgeben</h1>

            <p className="text-muted">
                Trage die Daten zu deinem Tier ein, damit passende Sitter es finden können.
            </p>

            <form onSubmit={handleSubmit} className="card">

                <div className="field">
                    <label>
                        Tierart
                    </label>
                     <select 
                        className="input"
                        value={petTypeId}
                        onChange={(e) => setPetTypeId(Number(e.target.value))}
                        required
                    >
                        {petTypes.map(pt => (
                            <option key={pt.petTypeId} value={pt.petTypeId}>
                                {pt.type}
                            </option>
                        ))}
                    </select>          
                </div>

                <div className="field">
                    <label>
                        Zeitraum von
                    </label>
                    <input 
                        type="date"
                        className="input"
                        value={startDate}
                        onChange={(e) =>
                            setStartDate(e.target.value)}
                        required
                />            
                </div>
                
                <div className="field">
                    <label>
                        Zeitraum bis
                    </label>
                    <input 
                        type="date"
                        className="input"
                        value={endDate}
                        onChange={(e) =>
                            setEndDate(e.target.value)}
                        required
                />            
                </div>
                
                
                <div className="field">
                    <label>
                        Ort
                    </label>
                    <input 
                        type="text"
                        className="input"
                        placeholder="Wien, Donaustadt"
                        value={location}
                        onChange={(e) =>
                            setLocation(e.target.value)}
                        required
                />                
                </div>

                {error && <p className="text-error">{error}</p>}

                <button type="submit" className="btn btn-primary btn-block">
                    Anzeige veröffentlichen
                </button>
            </form>
        </div>
    );
}