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

    // Offene Buchungsanfragen pro Anzeige zählen, für den "neue Anfragen"-Hinweis.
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

                        if (isEditing) {
                            return (
                                <ListingForm
                                    key={listing.listingId}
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
                            );
                        }

                        const breedLabel = listing.breed?.name ?? listing.customBreed ?? null;
                        const status = statusInfo(listing);
                        const pendingCount = pendingCounts[listing.listingId] ?? 0;

                        return (
                            <div key={listing.listingId} className="card my-listings__card">
                                <div className="my-listing-row">
                                    <div className="my-listing-row__thumb-wrap">
                                        {listing.image ? (
                                            <img className="my-listing-row__thumb" src={listing.image} alt={listing.petName} />
                                        ) : (
                                            <div className="my-listing-row__thumb-fallback" aria-hidden="true">🐾</div>
                                        )}
                                        <span className={`my-listing-row__status ${status.className}`}>
                                            {status.label}
                                        </span>
                                    </div>

                                    <div className="my-listing-row__content">
                                        <h3>{listing.petName}</h3>
                                        <p className="my-listing-row__meta">
                                            {listing.petType.type}
                                            {breedLabel ? ` · ${breedLabel}` : ""}
                                        </p>

                                        {listing.traits && listing.traits.length > 0 && (
                                            <div className="my-listing-row__traits">
                                                {listing.traits.map(tag => (
                                                    <span key={tag} className="badge badge-accent">{tag}</span>
                                                ))}
                                            </div>
                                        )}

                                        <div className="my-listing-row__facts">
                                            <span>
                                                <span className="my-listing-row__fact-label">Ort: </span>
                                                {listing.district.number}. Bezirk - {listing.district.name}
                                            </span>
                                            <span>
                                                <span className="my-listing-row__fact-label">Zeitraum: </span>
                                                {formatDate(String(listing.startDate))} – {formatDate(String(listing.endDate))}
                                            </span>
                                        </div>

                                        {pendingCount > 0 && (
                                            <Link to="/received-bookings" className="my-listing-row__requests-badge">
                                                🔔 {pendingCount} neue {pendingCount === 1 ? "Anfrage" : "Anfragen"}
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                <div className="my-listings__footer">
                                    <button className="btn btn-outline"
                                        onClick={() => setEditingListing(listing)}>Bearbeiten</button>
                                    <button className="btn btn-outline"
                                        onClick={() => handleToggleActive(listing)}>
                                        {listing.active ? "Deaktivieren" : "Aktivieren"}
                                    </button>
                                    <button className="btn btn-outline my-listings__delete-btn"
                                        onClick={() => handleDelete(listing.listingId)}>Löschen</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}