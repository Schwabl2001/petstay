import { useEffect, useState } from "react";
import type { ReviewResponse } from "../types/Index";
import { fetchReviewsForUser } from "../services/api";
import StarRatingDisplay from "./StarRatingDisplay";

interface Props {
    userId: number;
}

export default function ReviewsList({ userId }: Props) {
    const [reviews, setReviews] = useState<ReviewResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        fetchReviewsForUser(userId)
            .then(setReviews)
            .catch(err => console.error("Bewertungen konnten nicht geladen werden", err))
            .finally(() => setLoading(false));
    }, [userId]);

    if (loading) return null;

    const average = reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    return (
        <div className="card" style={{ marginTop: "1.5rem", padding: "1.25rem" }}>
            <button
                onClick={() => setExpanded(prev => !prev)}
                disabled={reviews.length === 0}
                style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: reviews.length === 0 ? "default" : "pointer",
                    fontFamily: "inherit"
                }}
            >
                <span style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <h3 style={{ margin: 0 }}>Bewertungen</h3>
                    {reviews.length > 0 && (
                        <>
                            <StarRatingDisplay rating={Math.round(average)} size="1.1rem" />
                            <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                                {average.toFixed(1)} / 5 ({reviews.length})
                            </span>
                        </>
                    )}
                </span>
                {reviews.length > 0 && (
                    <span style={{ fontSize: "1.1rem", color: "var(--color-muted)" }}>
                        {expanded ? "▲" : "▼"}
                    </span>
                )}
            </button>

            {reviews.length === 0 && (
                <p className="text-muted" style={{ marginTop: "0.5rem" }}>Noch keine Bewertungen erhalten.</p>
            )}

            {expanded && reviews.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", marginTop: "1rem" }}>
                    {reviews.map(review => (
                        <div
                            key={review.reviewId}
                            style={{ borderTop: "1px solid var(--color-border)", paddingTop: "0.75rem" }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <strong>{review.authorName}</strong>
                                <StarRatingDisplay rating={review.rating} size="1rem" />
                            </div>
                            {review.comment && (
                                <p style={{ marginTop: "0.35rem" }}>{review.comment}</p>
                            )}
                            <p className="text-muted" style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
                                {new Date(review.timestamp).toLocaleDateString("de-AT")}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}