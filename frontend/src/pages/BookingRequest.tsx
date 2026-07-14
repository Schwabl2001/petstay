import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";
import BookingCard from "../components/BookingCard";



interface Props {
    currentUser: User | null;
}

export default function SentBookings({ currentUser }: Props) {

    const [bookings, setBookings] = useState<BookingRequest[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!currentUser) return;

        fetch(`http://localhost:8080/api/bookings/sent/${currentUser.id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => res.json())
            .then(data => setBookings(data))
            .catch(err => {
                console.error("Fehler beim Laden", err);
                setError("Anfragen konnten nicht geladen werden.");
            });
    }, [currentUser]);

    return (
        <div className="page container">
            <h1>Meine gesendeten Anfragen</h1>

            {error && <p className="text-error">{error}</p>}

            {bookings.length === 0 && (
                <p className="text-muted">Du hast noch keine Anfragen gestellt.</p>
            )}

            {bookings.map(booking => (
    <BookingCard key={booking.bookingRequestId} booking={booking} />
))}
        </div>
    );
}