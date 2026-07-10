import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/Index";
import ListingForm, { type ListingFormData } from "../components/ListingForm";

interface Props {
    currentUser: User | null;
}

export default function CreateListing({ currentUser }: Props) {

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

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

    if (success) {
        return (
            <div className="page container">
                <div className="card">
                    <h2>Anzeige erfolgreich erstellt!</h2>
                    <p className="text-muted">Du wirst gleich weitergeleitet zu deinen Anzeigen.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page container">
            <h1>Anzeige aufgeben</h1>
            <p className="text-muted">Trage die Daten zu deinem Tier ein.</p>
            {error && <p className="text-error">{error}</p>}
            <ListingForm onSubmit={handleSubmit} submitLabel="Anzeige veröffentlichen" />
        </div>
    );
}