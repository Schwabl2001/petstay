import { useState, useEffect } from "react";

interface PetType {
    petTypeId: number;
    type: string;
}

interface Breed {
    breedId: number;
    name: string;
}

export interface ListingFormData {
    petName: string;
    petTypeId: number;
    breedId: number | null;
    traits: string;
    startDate: string;
    endDate: string;
    location: string;
}

interface Props {
    onSubmit: (data: ListingFormData) => void;
    initialData?: Partial<ListingFormData>;
    submitLabel?: string;
    onCancel?: () => void;
}

export default function ListingForm({ onSubmit, initialData, submitLabel = "Speichern", onCancel }: Props) {

    const [petTypes, setPetTypes] = useState<PetType[]>([]);
    const [petTypeId, setPetTypeId] = useState<number>(initialData?.petTypeId ?? 0);
    const [breeds, setBreeds] = useState<Breed[]>([]);
    const [breedId, setBreedId] = useState<number | null>(initialData?.breedId ?? null);
    const [petName, setPetName] = useState(initialData?.petName ?? "");
    const [traits, setTraits] = useState(initialData?.traits ?? "");
    const [startDate, setStartDate] = useState(initialData?.startDate ?? "");
    const [endDate, setEndDate] = useState(initialData?.endDate ?? "");
    const [location, setLocation] = useState(initialData?.location ?? "");

    // PetTypes laden
    useEffect(() => {
        fetch("http://localhost:8080/api/pettype", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => {
                setPetTypes(data);
                if (!initialData?.petTypeId && data.length > 0) {
                    setPetTypeId(data[0].petTypeId);
                }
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
                if (!initialData?.breedId) setBreedId(null);
            })
            .catch(err => console.error("Rassen konnten nicht geladen werden", err));
    }, [petTypeId]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        onSubmit({ petName, petTypeId, breedId, traits, startDate, endDate, location });
    }

    return (
        <form onSubmit={handleSubmit} className="card">

            <div className="field">
                <label>Tiername</label>
                <input className="input" placeholder="z.B. Bello" value={petName}
                    onChange={(e) => setPetName(e.target.value)} required />
            </div>

            <div className="field">
                <label>Tierart</label>
                <select className="input" value={petTypeId}
                    onChange={(e) => setPetTypeId(Number(e.target.value))} required>
                    {petTypes.map(pt => (
                        <option key={pt.petTypeId} value={pt.petTypeId}>{pt.type}</option>
                    ))}
                </select>
            </div>

            <div className="field">
                <label>Rasse</label>
                <select className="input" value={breedId ?? ""}
                    onChange={(e) => {
                        const val = e.target.value;
                        setBreedId(val === "" ? null : Number(val));
                    }}>
                    <option value="">Keine Angabe</option>
                    {breeds.map(b => (
                        <option key={b.breedId} value={b.breedId}>{b.name}</option>
                    ))}
                </select>
            </div>

            <div className="field">
                <label>Beschreibung</label>
                <textarea className="input" placeholder="z.B. verspielt, kinderlieb..."
                    value={traits} onChange={(e) => setTraits(e.target.value)} />
            </div>

            <div className="field">
                <label>Zeitraum von</label>
                <input type="date" className="input" value={startDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setStartDate(e.target.value)} required />
            </div>

            <div className="field">
                <label>Zeitraum bis</label>
                <input type="date" className="input" value={endDate}
                    min={startDate || new Date().toISOString().split("T")[0]}
                    onChange={(e) => setEndDate(e.target.value)} required />
            </div>

            <div className="field">
                <label>Ort</label>
                <input type="text" className="input" placeholder="Wien, Donaustadt"
                    value={location} onChange={(e) => setLocation(e.target.value)} required />
            </div>

            <div className="flex gap-sm" style={{ marginTop: "1rem" }}>
                <button type="submit" className="btn btn-primary btn-block">{submitLabel}</button>
                {onCancel && (
                    <button type="button" className="btn btn-outline" onClick={onCancel}>Abbrechen</button>
                )}
            </div>
        </form>
    );
}