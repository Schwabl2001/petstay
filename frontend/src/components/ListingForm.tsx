import { useState, useEffect } from "react";
import type { District } from "../types/Index";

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
    customBreed: string;
    traits: string;
    startDate: string;
    endDate: string;
    location: string;
    image: string;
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
    const [selectedTraits, setSelectedTraits] = useState<string[]>(
        initialData?.traits ? initialData.traits.split(",").map(t => t.trim()) : []);
    const [startDate, setStartDate] = useState(initialData?.startDate ?? "");
    const [endDate, setEndDate] = useState(initialData?.endDate ?? "");
    const [location, setLocation] = useState(initialData?.location ?? "");
    const [districts, setDistricts] = useState<District[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState(initialData?.image ?? "");
    const [customBreed, setCustomBreed] = useState(initialData?.customBreed ?? "");
    const [availableTraits, setAvailableTraits] = useState<{ traitID: number, name: string }[]>([]);
    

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

    // Traits laden wenn Tierart sich ändert
    useEffect(() => {
        if (petTypeId === 0) return;
        fetch(`http://localhost:8080/api/trait/pettype/${petTypeId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setAvailableTraits(data))
            .catch(err => console.error("Traits konnten nicht geladen werden", err));
    }, [petTypeId]);


    useEffect(() => {
        fetch("http://localhost:8080/api/district", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setDistricts(data))
            .catch(err => console.error("Bezirke konnten nicht geladen werden", err));
    }, []);


    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        let finalImageUrl = imageUrl;
        if (imageFile) {
            finalImageUrl = await uploadImage(imageFile);
            setImageUrl(finalImageUrl);
        }
        onSubmit({ petName, petTypeId, breedId, customBreed, traits: selectedTraits.join(", "), startDate, endDate, location, image: finalImageUrl });
    }


    async function uploadImage(file: File): Promise<string> {
        const formData = new FormData();
        formData.append("file", file);
        const response = await fetch("http://localhost:8080/api/files/upload", {
            method: "POST",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            body: formData
        });
        return response.text();
    }

    function toggleTrait(trait: string) {
        setSelectedTraits(prev =>
            prev.includes(trait)
                ? prev.filter(t => t !== trait)
                : [...prev, trait]
        );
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

            {breedId === null && (
                <div className="field">
                    <label>Eigene Rasse</label>
                    <input
                        className="input"
                        placeholder="z.B. Labradoodle"
                        value={customBreed}
                        onChange={(e) => setCustomBreed(e.target.value)}
                    />
                </div>
            )}

            <div className="field">
                <label>Charaktereigenschaften</label>
                <div className="flex gap-sm" style={{ flexWrap: "wrap" }}>
                    {availableTraits.map(trait => (
                        <button
                            key={trait.traitID}
                            type="button"
                            className={selectedTraits.includes(trait.name) ? "btn btn-primary" : "btn btn-outline"}
                            style={{ fontSize: "0.8rem", padding: "0.3rem 0.8rem" }}
                            onClick={() => toggleTrait(trait.name)}
                        >
                            {trait.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="field">
                <label>Bild</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setImageFile(file);
                        if (file) {
                            setImageUrl(URL.createObjectURL(file));  // ← Vorschau Bild sofort
                        }
                    }}
                />
                {imageUrl && (
                    <img src={imageUrl} alt="Vorschau"
                        style={{ width: "200px", marginTop: "0.5rem", borderRadius: "8px" }} />
                )}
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
                <label>Wiener Bezirk</label>
                <select className="input"
                    value={location} onChange={(e) => setLocation(e.target.value)} required>
                    <option value="">Bitte wählen</option>
                    {districts.map(d =>
                    (<option key={d.districtId} value={`${d.number}. Bezirk - ${d.name}`}>
                        {d.number}. Bezirk - {d.name}</option>
                    ))}
                </select>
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