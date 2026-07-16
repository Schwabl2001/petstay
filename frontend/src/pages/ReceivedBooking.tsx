import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";
import ReviewModal from "../components/ReviewModal";
import BookingCard from "../components/BookingCard";
import { invalidateReviewStats } from "../services/reviewStats";


interface Props {
    currentUser: User | null;
}

export default function ReceivedBookings({ currentUser }: Props) {

    const [bookings, setBookings] = useState<BookingRequest[]>([]);
    const [error, setError] = useState("");
    const [reviewTarget, setReviewTarget] = useState<BookingRequest | null>(null);
    const [reviewedBookingIds, setReviewedBookingIds] = useState<number[]>([]);

    useEffect(() => {
        if (!currentUser) return;

        fetch(`http://localhost:8080/api/bookings/received/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setBookings(data))
            .catch(err => console.error("Fehler beim Laden", err));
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
            setReviewedBookingIds(prev => [...prev, reviewTarget.bookingRequestId]);
            invalidateReviewStats(reviewTarget.requester.userId);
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
                <div className="booking-list">
                    {bookings.map(booking => {
                        const showActions = booking.bookingStatus === "PENDING" || isCompleted(booking);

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

                                            {isCompleted(booking) && (
                                                reviewedBookingIds.includes(booking.bookingRequestId) ? (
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
                    recipientName={`${reviewTarget.requester.firstName} ${reviewTarget.requester.lastName}`}
                    onClose={() => setReviewTarget(null)}
                    onSuccess={handleReviewSuccess}
                />
            )}
        </div>
    );
}