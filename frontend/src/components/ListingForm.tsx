import { useState, useEffect } from "react";
import type { District } from "../types/Index";
import "./ListingForm.css";

interface PetType {
    petTypeId: number;
    type: string;
}

interface Breed {
    breedId: number;
    name: string;
}

interface Trait {
    traitID: number;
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
    districtId: number;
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
   const [districtId, setDistrictId] = useState<number>(initialData?.districtId ?? 0);
    const [districts, setDistricts] = useState<District[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState(initialData?.image ?? "");
    const [customBreed, setCustomBreed] = useState(initialData?.customBreed ?? "");
    const [availableTraits, setAvailableTraits] = useState<Trait[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [submitting, setSubmitting] = useState(false);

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    // Bezirke laden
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
        setSubmitting(true);
        let finalImageUrl = imageUrl;
        if (imageFile) {
            finalImageUrl = await uploadImage(imageFile);
            setImageUrl(finalImageUrl);
        }
        onSubmit({ petName, petTypeId, breedId, customBreed, traits: selectedTraits.join(", "), startDate, endDate, districtId, image: finalImageUrl });
        setSubmitting(false);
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

    function handleFileSelected(file: File | null) {
        if (!file) return;
        setImageFile(file);
        setImageUrl(URL.createObjectURL(file));
    }

    function handleDrop(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0] ?? null;
        handleFileSelected(file);
    }

    function handleRemoveImage(e: React.MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        setImageFile(null);
        setImageUrl("");
    }

    return (
        <form onSubmit={handleSubmit} className="listing-form">

            {/* -------- Über dein Tier -------- */}
            <div className="listing-form__section">
                <h3 className="listing-form__section-title">Über dein Tier</h3>

                <div className="field">
                    <label>Tiername</label>
                    <input className="input" placeholder="z.B. Bello" value={petName}
                        onChange={(e) => setPetName(e.target.value)} required />
                </div>

                <div className="listing-form__grid">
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
                    <div className="listing-form__traits">
                        {availableTraits.map(trait => {
                            const active = selectedTraits.includes(trait.name);
                            return (
                                <button
                                    key={trait.traitID}
                                    type="button"
                                    className={`listing-form__trait ${active ? "listing-form__trait--active" : ""}`}
                                    onClick={() => toggleTrait(trait.name)}
                                >
                                    {active && "✓ "}{trait.name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* -------- Zeitraum & Ort -------- */}
            <div className="listing-form__section">
                <h3 className="listing-form__section-title">Zeitraum &amp; Ort</h3>

                <div className="listing-form__grid">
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
                </div>

                <div className="field">
                    <label>Wiener Bezirk</label>
                    <select className="input"
                        value={districtId} onChange={(e) => setDistrictId(Number(e.target.value))} required>
                        <option value="">Bitte wählen</option>
                        {districts.map(d => (
                            <option key={d.districtId} value={d.districtId}>
                                {d.number}. Bezirk - {d.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* -------- Foto -------- */}
            <div className="listing-form__section">
                <h3 className="listing-form__section-title">Foto</h3>

                {imageUrl ? (
                    <div className="listing-form__preview-wrap">
                        <div className="listing-form__preview">
                            <img src={imageUrl} alt="Vorschau" />
                            <button
                                type="button"
                                className="listing-form__preview-remove"
                                onClick={handleRemoveImage}
                                aria-label="Bild entfernen"
                            >
                                ✕
                            </button>
                        </div>
                        <label className="btn btn-outline">
                            Bild ändern
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
                            />
                        </label>
                    </div>
                ) : (
                    <div
                        className={`listing-form__dropzone ${isDragging ? "listing-form__dropzone--dragging" : ""}`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                    >
                        <div className="listing-form__dropzone-icon-wrap" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 7a2 2 0 0 1 2-2h2.2l1-1.5h5.6l1 1.5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                                <circle cx="12" cy="12.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                        </div>
                        <p className="listing-form__dropzone-text">Zieh ein Bild hierher oder klick zum Auswählen</p>
                        <p className="listing-form__dropzone-hint">JPG oder PNG, am besten im Querformat</p>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
                        />
                    </div>
                )}
            </div>

            <div className="listing-form__actions">
                <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                    {submitting ? "Wird gespeichert …" : submitLabel}
                </button>
                {onCancel && (
                    <button type="button" className="btn btn-outline" onClick={onCancel}>Abbrechen</button>
                )}
            </div>
        </form>
    );
}