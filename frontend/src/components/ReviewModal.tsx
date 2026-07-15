import { useState } from "react";
import StarRatingInput from "./StarRattingInput";
import { createReview } from "../services/api";

interface Props {
    authorId: number;
    recipientId: number;
    recipientName: string;
    onClose: () => void;
    onSuccess: () => void;
}

export default function ReviewModal({ authorId, recipientId, recipientName, onClose, onSuccess }: Props) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit() {
        if (rating === 0) {
            setError("Bitte wähle eine Sternebewertung aus.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await createReview({ authorId, recipientId, rating, comment });
            onSuccess();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Bewertung konnte nicht gespeichert werden.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000
            }}
            onClick={onClose}
        >
            <div
                className="card"
                style={{ maxWidth: "420px", width: "90%", padding: "1.5rem" }}
                onClick={e => e.stopPropagation()}
            >
                <h3 style={{ marginBottom: "0.25rem" }}>Bewertung abgeben</h3>
                <p className="text-muted" style={{ marginBottom: "1rem" }}>
                    Wie war deine Erfahrung mit {recipientName}?
                </p>

                <StarRatingInput value={rating} onChange={setRating} />

                <textarea
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Erzähl kurz von deiner Erfahrung (optional)"
                    rows={4}
                    maxLength={1000}
                    style={{
                        width: "100%",
                        marginTop: "1rem",
                        padding: "0.6rem",
                        borderRadius: "8px",
                        border: "1.5px solid var(--color-border)",
                        fontFamily: "inherit",
                        resize: "vertical"
                    }}
                />

                {error && <p className="text-error" style={{ marginTop: "0.5rem" }}>{error}</p>}

                <div className="flex gap-sm" style={{ marginTop: "1.25rem", justifyContent: "flex-end" }}>
                    <button className="btn btn-outline" onClick={onClose} disabled={submitting}>
                        Abbrechen
                    </button>
                    <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                        {submitting ? "Wird gesendet..." : "Bewertung absenden"}
                    </button>
                </div>
            </div>
        </div>
    );
}