import { useState, useEffect } from "react";
import type { User, Listing } from "../types/Index";

interface Props {
    currentUser: User | null;
}

export default function MyListings({ currentUser }: Props) {

    const [listings, setListings] = useState<Listing[]>([]);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);
    const [petName, setPetName] = useState("");
    const [location, setLocation] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [traits, setTraits] = useState("");
    

    useEffect(() => {
        if (!currentUser) return;

        fetch(`http://localhost:8080/api/listings/user/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setListings(data))
            .catch(err => console.error("Fehler beim Laden der Anzeigen", err));
    }, [currentUser]);

  function handleEdit(listing: Listing) {
        setEditingListing(listing);
        setPetName(listing.petName);
        setLocation(listing.location);
        setStartDate(String(listing.startDate));
        setEndDate(String(listing.endDate));
        setTraits(listing.traits ? listing.traits.join(", ") : "");
    }

 async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!editingListing || !currentUser) return;

        const response = await fetch(`http://localhost:8080/api/listings/${editingListing.listingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
                petName,
                location,
                startDate,
                endDate,
                //createdDate: editingListing.createDate,
                active: true,
                closed: false,
                image: null,
                ownerId: Number(currentUser.id),
                petTypeId: editingListing.petType.petTypeId,
                traits: traits ? traits.split(",").map(t => t.trim()) : [],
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

                        // Edit Formular
                        <form onSubmit={handleUpdate}>
                            <div className="field">
                                <label>Tiername</label>
                                <input className="input" value={petName}
                                    onChange={(e) => setPetName(e.target.value)} required />
                            </div>

                            
                            <div className="field">
                                <label>Ort</label>
                                <input className="input" value={location}
                                    onChange={(e) => setLocation(e.target.value)} required />
                            </div>
                            <div className="field">
                                <label>Von</label>
                                <input type="date" className="input" value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)} required />
                            </div>
                            <div className="field">
                                <label>Bis</label>
                                <input type="date" className="input" value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)} required />
                            </div>
                            <div className="field">
                                <label>Beschreibung</label>
                                <textarea className="input" value={traits}
                                    onChange={(e) => setTraits(e.target.value)} />
                            </div>
                            <div className="flex gap-sm" style={{ marginTop: "1rem" }}>
                                <button type="submit" className="btn btn-primary">Speichern</button>
                                <button type="button" className="btn btn-outline"
                                    onClick={() => setEditingListing(null)}>Abbrechen</button>
                            </div>
                        </form>

                    ) : (

                        // Anzeige anzeigen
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
                                    onClick={() => handleEdit(listing)}>Bearbeiten</button>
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