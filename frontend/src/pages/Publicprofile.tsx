import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { User, Listing } from "../types/Index";
import ListingCard from "../components/ListingCard";
import ReviewsList from "../components/ReviewsList";
import TopSitterBadge from "../components/TopSitterBadge";
import "./Profil.css";
import "./PublicProfile.css";

interface PublicUserDTO {
    userId: number;
    firstName: string;
    lastName: string;
    username: string;
    profilePicture: string | null;
    userRole: string;
    reviewCount: number;
    averageRating: number;
}

interface Props {
    currentUser: User | null;
}

export default function PublicProfile({ currentUser }: Props) {
    const { userId } = useParams<{ userId: string }>();

    const [profile, setProfile] = useState<PublicUserDTO | null>(null);
    const [listings, setListings] = useState<Listing[]>([]);
    const [bookedListings, setBookedListings] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!userId) return;
        setLoading(true);
        setError("");

        Promise.all([
            fetch(`http://localhost:8080/api/users/${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            }).then((res) => {
                if (!res.ok) throw new Error("Profil konnte nicht geladen werden.");
                return res.json();
            }),
            fetch(`http://localhost:8080/api/listings/user/${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            }).then((res) => (res.ok ? res.json() : [])),
        ])
            .then(([userData, listingData]) => {
                setProfile(userData);
                setListings(listingData);
            })
            .catch((err) => {
                setError(err instanceof Error ? err.message : "Profil konnte nicht geladen werden.");
            })
            .finally(() => setLoading(false));
    }, [userId]);

    async function handleBook(listingId: number) {
        if (!currentUser) return;
        const listing = listings.find((l) => l.listingId === listingId);
        if (!listing) return;

        try {
            await fetch("http://localhost:8080/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                    requesterId: Number(currentUser.id),
                    listingId,
                    startDate: listing.startDate,
                    endDate: listing.endDate,
                    timestamp: new Date().toISOString(),
                }),
            });
            setBookedListings((prev) => [...prev, listingId]);
            alert("Buchungsanfrage erfolgreich gesendet!");
        } catch (err) {
            console.error(err);
            alert("Fehler beim Senden der Anfrage.");
        }
    }

    if (loading) {
        return (
            <div className="container section">
                <p className="text-muted">Profil wird geladen …</p>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="container section">
                <p className="text-error">{error || "Profil nicht gefunden."}</p>
                <Link to="/suche" className="btn btn-outline">Zurück zur Suche</Link>
            </div>
        );
    }

    const activeListings = listings.filter((l) => l.active && !l.closed);

    return (
        <div className="container section">

            <div className="card profile-card">
                <div className="profile-card__avatar-large">
                    {profile.profilePicture ? (
                        <img src={profile.profilePicture} alt="Profil" />
                    ) : (
                        "🐾"
                    )}
                </div>
                <h2 className="profile-username">{profile.username}</h2>
                <p>{profile.firstName} {profile.lastName}</p>
                <TopSitterBadge reviewCount={profile.reviewCount} averageRating={profile.averageRating} />
            </div>

            <ReviewsList userId={profile.userId} />

            <div className="public-profile__listings">
                <h3>Anzeigen von {profile.firstName}</h3>

                {activeListings.length === 0 ? (
                    <p className="text-muted">Aktuell keine aktiven Anzeigen.</p>
                ) : (
                    <div className="grid grid-2">
                        {activeListings.map((listing) => (
                            <ListingCard
                                key={listing.listingId}
                                listing={listing}
                                currentUser={currentUser}
                                onBook={handleBook}
                                isBooked={bookedListings.includes(listing.listingId)}
                            />
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}