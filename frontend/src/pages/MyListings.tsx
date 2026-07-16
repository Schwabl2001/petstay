import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { User, Listing } from "../types/Index";
import ListingForm, { type ListingFormData } from "../components/ListingForm";
import ListingCard from "../components/ListingCard";
import "./MyListings.css";

interface Props {
    currentUser: User | null;
}

export default function MyListings({ currentUser }: Props) {

    const [listings, setListings] = useState<Listing[]>([]);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!currentUser) return;
        setLoading(true);
        fetch(`http://localhost:8080/api/listings/user/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setListings(data))
            .catch(err => console.error("Fehler beim Laden", err))
            .finally(() => setLoading(false));
    }, [currentUser]);

    async function handleUpdate(data: ListingFormData) {
        if (!editingListing || !currentUser) return;

        const response = await fetch(`http://localhost:8080/api/listings/${editingListing.listingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
                ...data, //alle Felder von export interface ListingFormData auf einmal kopiert 
                createdDate: new Date().toISOString().split("T")[0],
                active: true,
                closed: false,
                //image: null,
                ownerId: Number(currentUser.id),
                traits: data.traits ? data.traits.split(",").map(t => t.trim()) : [],
            }),
        });

        const updated = await response.json();
        setListings(listings.map(l => l.listingId === updated.listingId ? updated : l));
        setEditingListing(null);
    }

    async function handleDelete(listingId: number) {
        if (!window.confirm("Diese Anzeige wirklich endgültig löschen?")) return;

        await fetch(`http://localhost:8080/api/listings/${listingId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setListings(listings.filter(l => l.listingId !== listingId));
    }

    return (
        <div className="page container">

            <div className="my-listings__header">
                <div>
                    <h1 className="my-listings__title">Meine Anzeigen</h1>
                    <p className="text-muted my-listings__subtitle">Verwalte deine Betreuungsangebote.</p>
                </div>
                <Link to="/listing" className="btn btn-primary">
                    + Neue Anzeige
                </Link>
            </div>

            {loading ? (
                <p className="text-muted">Wird geladen …</p>
            ) : listings.length === 0 ? (
                <div className="card my-listings__empty">
                    <div className="my-listings__empty-icon" aria-hidden="true">🐾</div>
                    <h3>Noch keine Anzeigen</h3>
                    <p className="text-muted">Leg deine erste Betreuungsanzeige an – dauert nur ein paar Minuten.</p>
                    <Link to="/listing" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                        Anzeige erstellen
                    </Link>
                </div>
            ) : (
                <div className="my-listings__grid">
                    {listings.map(listing => {
                        const isEditing = editingListing?.listingId === listing.listingId;
                        return (
                            <div
                                key={listing.listingId}
                                className={`my-listings__item ${isEditing ? "my-listings__item--editing" : ""}`}
                            >
                                {isEditing ? (
                                    <ListingForm
                                        onSubmit={handleUpdate}
                                        submitLabel="Speichern"
                                        onCancel={() => setEditingListing(null)}
                                        initialData={{
                                            petName: listing.petName,
                                            petTypeId: listing.petType.petTypeId,
                                            breedId: listing.breed?.breedId ?? null,
                                            traits: listing.traits ? listing.traits.join(", ") : "",
                                            startDate: String(listing.startDate),
                                            endDate: String(listing.endDate),
                                            location: listing.location,
                                            image: listing.image ?? "",
                                        }}
                                    />
                                ) : (
                                    <>
                                        <ListingCard
                                            listing={listing}
                                            currentUser={currentUser}
                                            showOwnerStatus
                                        />
                                        <div className="my-listings__actions">
                                            <button className="btn btn-outline"
                                                onClick={() => setEditingListing(listing)}>Bearbeiten</button>
                                            <button className="btn btn-outline my-listings__delete-btn"
                                                onClick={() => handleDelete(listing.listingId)}>Löschen</button>
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}