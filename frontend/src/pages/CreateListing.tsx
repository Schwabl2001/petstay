import { useState, useEffect } from "react";
import type { User } from "../types/Index";

interface PetType {
    petTypeId: number;
    type: string;
}

interface Breed {
    breedId: number;
    name: string;
}

interface Props {
    currentUser: User | null;
}

export default function CreateListing({ currentUser }: Props) {

    const [petTypes, setPetTypes] = useState<PetType[]>([]);
    const [petTypeId, setPetTypeId] = useState<number>(0);
    const [breeds, setBreeds] = useState<Breed[]>([]);
    const [breedId, setBreedId] = useState<number | null>(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [location, setLocation] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [petName, setPetName] = useState("");
    const [traits, setTraits] = useState("");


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

    // Breeds laden wenn Tierart sich ändert
    useEffect(() => {
        if (petTypeId === 0) return;
        fetch(`http://localhost:8080/api/breed/pettype/${petTypeId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => {
                setBreeds(data);
                setBreedId(null);  //wenn Tierart wechselt
            })
            .catch(err => console.error("Rassen konnten nicht geladen werden", err));
    }, [petTypeId]);


    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log("currentUser.id:", currentUser?.id);

        if (!currentUser) {
            setError("Kein User eingeloggt.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/listings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                    startDate,
                    endDate,
                    createdDate: new Date().toISOString().split("T")[0],
                    location,
                    active: true,
                    closed: false,
                    image: null,
                    ownerId: Number(currentUser.id),
                    petTypeId,
                    breedId,
                    petName,
                    traits: traits ? traits.split(",").map(t => t.trim()) : [],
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
                    <label>Tiername</label>
                    <input
                        className="input"
                        placeholder="z.B. Bello"
                        value={petName}
                        onChange={(e) => setPetName(e.target.value)}
                        required
                    />
                </div>

                <div className="field">
                    <label>Tierart</label>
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
                    <label>Rasse</label>
                    <select
                        className="input"
                        value={breedId ?? ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            setBreedId(val === "" ? null : Number(val));
                        }}
                    >
                        <option value="">Keine Angabe</option>
                        {breeds.map(b => (
                            <option key={b.breedId} value={b.breedId}>
                                {b.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="field">
                    <label>Beschreibung</label>
                    <textarea
                        className="input"
                        placeholder="z.B. verspielt, kinderlieb..."
                        value={traits}
                        onChange={(e) => setTraits(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label>Zeitraum von</label>
                    <input
                        type="date"
                        className="input"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        required
                    />
                </div>

                <div className="field">
                    <label>Zeitraum bis</label>
                    <input
                        type="date"
                        className="input"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        required
                    />
                </div>

                <div className="field">
                    <label>Ort</label>
                    <input
                        type="text"
                        className="input"
                        placeholder="Wien, Donaustadt"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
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