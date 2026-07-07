import { useState, useEffect } from "react";
import type { User, Listing } from "../types/Index";
import ListingForm, { type ListingFormData } from "../components/ListingForm";

interface Props {
    currentUser: User | null;
}

export default function MyListings({ currentUser }: Props) {

    const [listings, setListings] = useState<Listing[]>([]);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);

    useEffect(() => {
        if (!currentUser) return;
        fetch(`http://localhost:8080/api/listings/user/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setListings(data))
            .catch(err => console.error("Fehler beim Laden", err));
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
                image: null,
                ownerId: Number(currentUser.id),
                traits: data.traits ? data.traits.split(",").map(t => t.trim()) : [],
            }),
        });

        const updated = await response.json();
        setListings(listings.map(l => l.listingId === updated.listingId ? updated : l));
        setEditingListing(null);
    }

    async function handleDelete(listingId: number) {
        await fetch(`http://localhost:8080/api/listings/${listingId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setListings(listings.filter(l => l.listingId !== listingId));
    }

    return (
        <div className="page container">
            <h1>Meine Anzeigen</h1>

            {listings.length === 0 && (
                <p className="text-muted">Du hast noch keine Anzeigen erstellt.</p>
            )}

            {listings.map(listing => (
                <div key={listing.listingId} className="card" style={{ marginBottom: "1rem" }}>

                    {editingListing?.listingId === listing.listingId ? (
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
                            }}
                        />
                    ) : (
                        <>
                            <h3>{listing.petName}</h3>
                            <p className="text-muted">{listing.petType?.type}</p>
                            {listing.breed && <p className="text-muted">Rasse: {listing.breed.name}</p>}
                            <p className="text-muted">Ort: {listing.location}</p>
                            <p className="text-muted">Von: {listing.startDate} Bis: {listing.endDate}</p>
                            {listing.traits && listing.traits.length > 0 && (
                                <div className="flex gap-sm" style={{ flexWrap: "wrap" }}>
                                    {listing.traits.map(tag => (
                                        <span key={tag} className="badge badge-accent">{tag}</span>
                                    ))}
                                </div>
                            )}
                            <div className="flex gap-sm" style={{ marginTop: "1rem" }}>
                                <button className="btn btn-outline"
                                    onClick={() => setEditingListing(listing)}>Bearbeiten</button>
                                <button className="btn btn-primary"
                                    onClick={() => handleDelete(listing.listingId)}>Löschen</button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}