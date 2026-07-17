import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserById } from "../services/api";
import type { PublicUserResponse } from "../services/api";
import ReviewsList from "../components/ReviewsList";
import TopSitterBadge from "../components/TopSitterBadge";
import "./Profil.css";

export default function UserProfile() {
    const { userId } = useParams<{ userId: string }>();
    const [user, setUser] = useState<PublicUserResponse | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;

        setLoading(true);
        fetchUserById(Number(userId))
            .then(setUser)
            .catch(() => setError("User konnte nicht gefunden werden."))
            .finally(() => setLoading(false));
    }, [userId]);

    if (loading) return <div className="container section">Lädt …</div>;

    if (error || !user) {
        return (
            <div className="container section">
                <p className="text-error">{error || "User konnte nicht gefunden werden."}</p>
                <Link to="/home" className="btn btn-outline" style={{ marginTop: "1rem" }}>
                    Zurück zur Startseite
                </Link>
            </div>
        );
    }

    return (
        <div className="container section">
            <div className="card profile-card">
                <div className="profile-card__avatar-large">
                    {user.profilePicture ? (
                        <img src={user.profilePicture} alt="Profil" />
                    ) : (
                        "🐾"
                    )}
                </div>
                <h2 className="profile-username" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    {user.username}
                    <TopSitterBadge reviewCount={user.reviewCount} averageRating={user.averageRating} />
                </h2>
                <p>
                    {user.firstName} {user.lastName}
                </p>
            </div>

            <ReviewsList userId={user.userId} />
        </div>
    );
}