import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";
import BookingCard from "../components/BookingCard";


interface Props {
    currentUser: User | null;
}

export default function ReceivedBookings({ currentUser }: Props) {

    //console.log("currentUser:", currentUser);

    const [bookings, setBookings] = useState<BookingRequest[]>([]);
    const [error, setError] = useState("");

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
        setError("Fehler beim Ablehnen der Anfrage.");  // ← hier
    }
    }

    return (
        <div className="page container">
            <h1>Erhaltene Buchungsanfragen</h1>

            {bookings.length === 0 && (
                <p className="text-muted">Keine Buchungsanfragen vorhanden.</p>
            )}

            {bookings.map(booking => (
    <BookingCard
        key={booking.bookingRequestId}
        booking={booking}
        actions={
            booking.bookingStatus === "PENDING" ? (
                <div className="flex gap-sm" style={{ marginTop: "1rem" }}>
                    <button className="btn btn-primary"
                        onClick={() => handleAccept(booking.bookingRequestId)}>Annehmen</button>
                    <button className="btn btn-outline"
                        onClick={() => handleReject(booking.bookingRequestId)}>Ablehnen</button>
                </div>
            ) : null
        }
    />
))}

            {error && <p className="text-error">{error}</p>}
        </div>
    );
}