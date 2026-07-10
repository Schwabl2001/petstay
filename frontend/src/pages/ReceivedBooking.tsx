import { useState, useEffect } from "react";
import type { User, BookingRequest } from "../types/Index";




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
                    <p className="text-muted">
                        Anfrage von: {booking.requester.firstName} {booking.requester.lastName}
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

                </div>
            ))}

            {error && <p className="text-error">{error}</p>}
        </div>
    );
}