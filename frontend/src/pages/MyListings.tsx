import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { User, Listing } from "../types/Index";
import ListingForm, { type ListingFormData } from "../components/ListingForm";
import "./MyListings.css";

interface Props {
    currentUser: User | null;
}

interface BookingSummary {
    bookingRequestId: number;
    bookingStatus: string;
    listing: { listingId: number };
}

function formatDate(value: string): string {
    if (!value) return "–";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("de-AT", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function statusInfo(listing: Listing): { label: string; className: string } {
    if (listing.closed) return { label: "Abgeschlossen", className: "my-listing-row__status--closed" };
    if (listing.active) return { label: "Aktiv", className: "my-listing-row__status--active" };
    return { label: "Inaktiv", className: "my-listing-row__status--inactive" };
}

export default function MyListings({ currentUser }: Props) {

    const [listings, setListings] = useState<Listing[]>([]);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);
    const [pendingCounts, setPendingCounts] = useState<Record<number, number>>({});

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

    useEffect(() => {
        if (!currentUser) return;
        fetch(`http://localhost:8080/api/bookings/received/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then((bookings: BookingSummary[]) => {
                const counts: Record<number, number> = {};
                bookings.forEach(b => {
                    if (b.bookingStatus === "PENDING") {
                        counts[b.listing.listingId] = (counts[b.listing.listingId] ?? 0) + 1;
                    }
                });
                setPendingCounts(counts);
            })
            .catch(err => console.error("Buchungsanfragen konnten nicht geladen werden", err));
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
                ...data,
                createdDate: new Date().toISOString().split("T")[0],
                active: true,
                closed: false,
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

    async function handleToggleActive(listing: Listing) {
        const response = await fetch(`http://localhost:8080/api/listings/${listing.listingId}/toggle-active`, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });
        const updated = await response.json();
        setListings(listings.map(l =>
            l.listingId === updated.listingId ? updated : l
        ));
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
                <div className="my-listings__list">
                    {listings.map(listing => {
                        const isEditing = editingListing?.listingId === listing.listingId;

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
                                 districtId: listing.district?.districtId ?? 0,
                                image: listing.image ?? "",
                            }}
                        />
                    ) : (
                        <>
                            <ListingCard
                                listing={listing}
                                currentUser={currentUser}
                            />

                            <button className="btn btn-outline"
                                onClick={() => setEditingListing(listing)}>Bearbeiten</button>
                            <button className="btn btn-primary"
                                onClick={() => handleDelete(listing.listingId)}>Löschen</button>


                            <button
                                className={listing.active ? "btn btn-outline" : "btn btn-primary"}
                                onClick={() => handleToggleActive(listing)}
                            >
                                {listing.active ? "Deaktivieren" : "Aktivieren"}
                            </button>

                        </>
                    )}
                </div>
            )}
        </div>
    );
}