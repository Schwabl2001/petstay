import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/Index";
import ListingForm, { type ListingFormData } from "../components/ListingForm";
import "./CreateListing.css";

interface Props {
    currentUser: User | null;
}

export default function CreateListing({ currentUser }: Props) {

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const [template, setTemplate] = useState<Partial<ListingFormData> | undefined>(undefined);
    const [templateLoaded, setTemplateLoaded] = useState(false);
    const [loadingTemplate, setLoadingTemplate] = useState(false);

    async function handleSubmit(data: ListingFormData) {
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
                    ...data, //alle Felder von export interface ListingFormData auf einmal kopiert 
                    createdDate: new Date().toISOString().split("T")[0],
                    active: true,
                    closed: false,
                    image: data.image,
                    ownerId: Number(currentUser.id),
                    traits: data.traits ? data.traits.split(",").map(t => t.trim()) : [],
                }),
            });

            if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Anzeige konnte nicht erstellt werden");
            }

            setSuccess(true);
            setTimeout(() => {
                navigate("/myListings");
            }, 2000);

        } catch (err) {
            console.error(err);
            setError("Fehler beim Erstellen der Anzeige.");
        }
    }

    async function loadLastListing() {
        if (!currentUser) return;
        setLoadingTemplate(true);

        try {
            const data = await fetch(`http://localhost:8080/api/listings/user/${currentUser.id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            }).then(res => res.json());

            if (data.length > 0) {
                const last = data[data.length - 1];
                setTemplate({
                    petName: last.petName,
                    petTypeId: last.petType.petTypeId,
                    breedId: last.breed?.breedId ?? null,
                    customBreed: last.customBreed ?? "",
                    traits: last.traits?.join(", ") ?? "",
                    districtId: last.district.districtId,
                    image: last.image ?? "",
                });
                setTemplateLoaded(true);
            }
        } finally {
            setLoadingTemplate(false);
        }
    }

    if (success) {
        return (
            <div className="page container">
                <div className="card create-listing__success">
                    <svg className="create-listing__checkmark" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle
                            className="create-listing__checkmark-circle"
                            cx="34" cy="34" r="30"
                        />
                        <path
                            className="create-listing__checkmark-check"
                            d="M20 34.5L29 43.5L48 24.5"
                        />
                    </svg>
                    <h2>Anzeige erfolgreich erstellt!</h2>
                    <p className="text-muted">Du wirst gleich weitergeleitet zu deinen Anzeigen.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page container">
            <div className="create-listing__header">
                <span className="create-listing__eyebrow">Neue Anzeige</span>
                <h1 className="create-listing__title">Anzeige aufgeben</h1>
                <p className="create-listing__subtitle text-muted">
                    Trage die Daten zu deinem Tier ein – dauert nur ein paar Minuten.
                </p>
            </div>

            <div className="create-listing__body">

                <div className="create-listing__template-bar">
                    <p className="create-listing__template-hint">
                        Schon mal eine Anzeige erstellt? Übernimm die Angaben als Vorlage.
                    </p>
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={loadLastListing}
                        disabled={loadingTemplate}
                    >
                        {loadingTemplate ? "Wird geladen …" : "📋 Letzte Anzeige übernehmen"}
                    </button>
                </div>

                {templateLoaded && (
                    <div className="create-listing__warning">
                        ⚠️ Bitte Zeitraum anpassen – der ist noch von der letzten Anzeige übernommen.
                    </div>
                )}

                {error && <p className="text-error">{error}</p>}

                <ListingForm
                    key={template ? JSON.stringify(template) : "empty"}
                    onSubmit={handleSubmit}
                    initialData={template}
                    submitLabel="Anzeige veröffentlichen"
                />
            </div>
        </div>
    );
}