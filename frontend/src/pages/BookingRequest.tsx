import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";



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
                <div key={booking.bookingRequestId} className="card" style={{ marginBottom: "1rem" }}>

                    <h3>{booking.listing.petName}</h3>
                    <p className="text-muted">Tierart: {booking.listing.petType.type}</p>
                     {booking.listing.traits && booking.listing.traits.length > 0 && (
                        <div className="flex gap-sm" style={{ flexWrap: "wrap" }}>
                            {booking.listing.traits.map((tag) => (
                                <span key={tag} className="badge badge-accent">{tag}</span>
                            ))}
                        </div>
                    )}
                    {booking.listing.image && (
                        <img
                            src={booking.listing.image}
                            alt={booking.listing.petName}
                            style={{ width: "200px", height: "150px", objectFit: "cover", borderRadius: "8px", marginBottom: "0.5rem" }}
                        />
                    )}
                    <p className="text-muted">Ort: {booking.listing.location}</p>
                    <p className="text-muted">Von: {booking.startDate} Bis: {booking.endDate}</p>
                    <p className="text-muted">Anzeige von: {booking.listing.owner.username}</p>

                    <p className="text-muted">
                        Status: <strong>
                            {booking.bookingStatus === "PENDING" && "⏳ Ausstehend"}
                            {booking.bookingStatus === "ACCEPTED" && "✅ Angenommen"}
                            {booking.bookingStatus === "REJECTED" && "❌ Abgelehnt"}
                            {booking.bookingStatus === "COMPLETED" && "🏁 Abgeschlossen"}
                            {booking.bookingStatus === "CANCELED" && "🚫 Storniert"}
                        </strong>
                    </p>

                </div>
            ))}
        </div>
    );
}