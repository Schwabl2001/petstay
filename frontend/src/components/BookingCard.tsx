import type { BookingRequest } from "../types/Index";

interface Props {
    booking: BookingRequest;
    actions?: React.ReactNode;
}

export default function BookingCard({ booking, actions }: Props) {
    return (
        <div className="card" style={{ marginBottom: "1rem" }}>
            <h3>{booking.listing.petName}</h3>
            <p className="text-muted"> {booking.listing.petType.type}</p>

            {booking.listing.breed && (
                <p className="text-muted"> {booking.listing.breed.name}</p>
            )}

            {booking.listing.customBreed && (
                <p className="text-muted">Rasse: {booking.listing.customBreed}</p>
            )}

            {booking.listing.traits && booking.listing.traits.length > 0 && (
                <div className="flex gap-sm" style={{ flexWrap: "wrap", marginBottom: "0.5rem" }}>
                    {booking.listing.traits.map(tag => (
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

            {actions}
        </div>
    );
}