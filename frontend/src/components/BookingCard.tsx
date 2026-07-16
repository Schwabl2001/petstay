import { Link } from "react-router-dom";
import type { BookingRequest } from "../types/Index";
import TopSitterBadge from "./TopSitterBadge";

interface Props {
    booking: BookingRequest;
    actions?: React.ReactNode;
    variant?: "sent" | "received";
}

export default function BookingCard({ booking, actions, variant = "sent" }: Props) {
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

            {variant === "sent" ? (
                <p className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    Anzeige von:{" "}
                    <Link to={`/users/${booking.listing.owner.userId}`}>
                        {booking.listing.owner.username}
                    </Link>
                    <TopSitterBadge
                        reviewCount={booking.listing.owner.reviewCount}
                        averageRating={booking.listing.owner.averageRating}
                    />
                </p>
            ) : (
                <p className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    Angefragt von:{" "}
                    <Link to={`/users/${booking.requester.userId}`}>
                        {booking.requester.firstName} {booking.requester.lastName}
                    </Link>
                    <TopSitterBadge
                        reviewCount={booking.requester.reviewCount}
                        averageRating={booking.requester.averageRating}
                    />
                </p>
            )}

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