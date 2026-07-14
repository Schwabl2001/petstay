import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { User, BookingRequest } from "../types/Index";
import ReviewModal from "../components/ReviewModal";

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

    // Betreuung gilt als abgeschlossen, wenn die Buchung angenommen wurde
    // und das Enddatum in der Vergangenheit liegt
    function isCompleted(booking: BookingRequest) {
        return booking.bookingStatus === "ACCEPTED" && new Date(booking.endDate) < new Date();
    }

    function handleReviewSuccess() {
        if (reviewTarget) {
            setReviewedBookingIds(prev => [...prev, reviewTarget.bookingRequestId]);
        }
        setReviewTarget(null);
    }

    return (
        <div className="page container">
            <h1>Erhaltene Buchungsanfragen</h1>

            {bookings.length === 0 && (
                <p className="text-muted">Keine Buchungsanfragen vorhanden.</p>
            )}

            {bookings.map(booking => (
                <div key={booking.bookingRequestId} className="card" style={{ marginBottom: "1rem" }}>

                    <h3>{booking.listing.petName}</h3>
                    <p className="text-muted">Tierart: {booking.listing.petType.type}</p>
                    <p className="text-muted">Ort: {booking.listing.location}</p>
                    <p className="text-muted">Von: {booking.startDate} Bis: {booking.endDate}</p>
                    <p className="text-muted">
                        Anfrage von:{" "}
                        <Link to={`/users/${booking.requester.userId}`} style={{ color: "var(--color-primary)", fontWeight: 600 }}>
                            {booking.requester.username}
                        </Link>
                        {" "}({booking.requester.firstName} {booking.requester.lastName})
                    </p>

                    <p className="text-muted">
                        Status: <strong>{booking.bookingStatus}</strong>
                    </p>

                    {booking.bookingStatus === "PENDING" && (
                        <div className="flex gap-sm" style={{ marginTop: "1rem" }}>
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
                        </div>
                    )}

                    {booking.bookingStatus === "ACCEPTED" && (
                        <p style={{ color: "green", marginTop: "0.5rem" }}>✅ Angenommen</p>
                    )}

                    {booking.bookingStatus === "REJECTED" && (
                        <p style={{ color: "red", marginTop: "0.5rem" }}>❌ Abgelehnt</p>
                    )}

                    {isCompleted(booking) && (
                        reviewedBookingIds.includes(booking.bookingRequestId) ? (
                            <p style={{ color: "var(--color-primary)", marginTop: "0.5rem" }}>
                                ⭐ Danke für deine Bewertung!
                            </p>
                        ) : (
                            <button
                                className="btn btn-primary"
                                style={{ marginTop: "0.75rem" }}
                                onClick={() => setReviewTarget(booking)}
                            >
                                Bewertung abgeben
                            </button>
                        )
                    )}

                </div>
            ))}

            {error && <p className="text-error">{error}</p>}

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