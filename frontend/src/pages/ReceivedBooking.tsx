import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";
import ReviewModal from "../components/ReviewModal";
import BookingCard from "../components/BookingCard";


interface Props {
    currentUser: User | null;
}

interface ReviewSummary {
    recipientId: number;
}

export default function ReceivedBookings({ currentUser }: Props) {

    const [bookings, setBookings] = useState<BookingRequest[]>([]);
    const [error, setError] = useState("");
    const [reviewTarget, setReviewTarget] = useState<BookingRequest | null>(null);
    // Wer wurde bereits bewertet — kommt vom Backend, bleibt also auch nach einem Reload korrekt.
    const [reviewedRecipientIds, setReviewedRecipientIds] = useState<Set<number>>(new Set());

    useEffect(() => {
        if (!currentUser) return;

        fetch(`http://localhost:8080/api/bookings/received/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setBookings(data))
            .catch(err => console.error("Fehler beim Laden", err));
    }, [currentUser]);

    // Welche User hat der eingeloggte User bereits bewertet?
    useEffect(() => {
        if (!currentUser) return;

        fetch(`http://localhost:8080/api/reviews/author/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then((reviews: ReviewSummary[]) => {
                setReviewedRecipientIds(new Set(reviews.map(r => r.recipientId)));
            })
            .catch(err => console.error("Bewertungen konnten nicht geladen werden", err));
    }, [currentUser]);

    async function handleAccept(bookingRequestId: number) {
        try {
        await fetch(`http://localhost:8080/api/bookings/${bookingRequestId}/accept`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setBookings(bookings.map(b =>
            b.bookingRequestId === bookingRequestId
                ? { ...b, bookingStatus: "ACCEPTED" }
                : b
        ));
        } catch (err) {
        console.error(err);
        setError("Fehler beim Annehmen der Anfrage.");
    }
    }

    async function handleReject(bookingRequestId: number) {
        try {
        await fetch(`http://localhost:8080/api/bookings/${bookingRequestId}/reject`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setBookings(bookings.map(b =>
            b.bookingRequestId === bookingRequestId
                ? { ...b, bookingStatus: "REJECTED" }
                : b
        ));
         } catch (err) {
        console.error(err);
        setError("Fehler beim Ablehnen der Anfrage.");
    }
    }

    function isCompleted(booking: BookingRequest) {
        return booking.bookingStatus === "ACCEPTED" && new Date(booking.endDate) < new Date();
    }

    function handleReviewSuccess() {
        if (reviewTarget) {
            setReviewedRecipientIds(prev => new Set(prev).add(reviewTarget.requester.userId));
        }
        setReviewTarget(null);
    }

    return (
        <div className="page container">
            <h1>Erhaltene Buchungsanfragen</h1>
            <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
                Anfragen von Usern, die deine Anzeigen buchen möchten.
            </p>

            {error && <p className="text-error">{error}</p>}

            {bookings.length === 0 ? (
                <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
                    <p className="text-muted" style={{ margin: 0 }}>Keine Buchungsanfragen vorhanden.</p>
                </div>
            ) : (
                <div className="stacked-list">
                    {bookings.map(booking => {
                        const completed = isCompleted(booking);
                        const alreadyReviewed = reviewedRecipientIds.has(booking.requester.userId);
                        const showActions = booking.bookingStatus === "PENDING" || completed;

                        return (
                            <BookingCard
                                key={booking.bookingRequestId}
                                booking={booking}
                                variant="received"
                                actions={
                                    showActions ? (
                                        <>
                                            {booking.bookingStatus === "PENDING" && (
                                                <>
                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={() => handleAccept(booking.bookingRequestId)}
                                                    >
                                                        Annehmen
                                                    </button>
                                                    <button
                                                        className="btn btn-outline"
                                                        onClick={() => handleReject(booking.bookingRequestId)}
                                                    >
                                                        Ablehnen
                                                    </button>
                                                </>
                                            )}

                                            {completed && (
                                                alreadyReviewed ? (
                                                    <p style={{ color: "var(--color-primary)", margin: 0, fontWeight: 600 }}>
                                                        ⭐ Danke für deine Bewertung!
                                                    </p>
                                                ) : (
                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={() => setReviewTarget(booking)}
                                                    >
                                                        Bewertung abgeben
                                                    </button>
                                                )
                                            )}
                                        </>
                                    ) : undefined
                                }
                            />
                        );
                    })}
                </div>
            )}

            {reviewTarget && currentUser && (
                <ReviewModal
                    authorId={Number(currentUser.id)}
                    recipientId={reviewTarget.requester.userId}
                    recipientName={reviewTarget.requester.username}
                    onClose={() => setReviewTarget(null)}
                    onSuccess={handleReviewSuccess}
                />
            )}
        </div>
    );
}