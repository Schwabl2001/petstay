import { Link } from "react-router-dom";
import type { BookingRequest } from "../types/Index";
import TopSitterBadge from "./TopSitterBadge";
import "./BookingCard.css";

interface Props {
    booking: BookingRequest;
    actions?: React.ReactNode;
    variant?: "sent" | "received";
}

function formatDate(value: string): string {
    if (!value) return "–";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("de-AT", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function getInitial(name: string): string {
    return name?.[0]?.toUpperCase() ?? "?";
}

function statusMeta(status: string): { label: string; className: string } {
    switch (status) {
        case "PENDING":
            return { label: "Ausstehend", className: "booking-card__status--pending" };
        case "ACCEPTED":
            return { label: "Angenommen", className: "booking-card__status--accepted" };
        case "REJECTED":
            return { label: "Abgelehnt", className: "booking-card__status--rejected" };
        case "COMPLETED":
            return { label: "Abgeschlossen", className: "booking-card__status--completed" };
        case "CANCELED":
            return { label: "Storniert", className: "booking-card__status--rejected" };
        default:
            return { label: status, className: "booking-card__status--pending" };
    }
}

export default function BookingCard({ booking, actions, variant = "sent" }: Props) {
    const listing = booking.listing;
    const breedLabel = listing.breed?.name ?? listing.customBreed ?? null;
    const status = statusMeta(booking.bookingStatus);

    const person =
        variant === "sent"
            ? { name: listing.owner.username, userId: listing.owner.userId, prefix: "Anzeige von" }
            : {
                name: `${booking.requester.firstName} ${booking.requester.lastName}`,
                userId: booking.requester.userId,
                prefix: "Angefragt von",
            };

    return (
        <div className="card booking-card">
            <div className="booking-card__row">
                <div className="booking-card__thumb-wrap">
                    {listing.image ? (
                        <img className="booking-card__thumb" src={listing.image} alt={listing.petName} />
                    ) : (
                        <div className="booking-card__thumb-fallback" aria-hidden="true">🐾</div>
                    )}
                </div>

                <div className="booking-card__content">
                    <div className="booking-card__title-row">
                        <h3>{listing.petName}</h3>
                        <span className={`badge ${status.className}`}>{status.label}</span>
                    </div>

                    <p className="booking-card__meta">
                        {listing.petType.type}
                        {breedLabel ? ` · ${breedLabel}` : ""}
                    </p>

                    {listing.traits && listing.traits.length > 0 && (
                        <div className="booking-card__traits">
                            {listing.traits.map((tag) => (
                                <span key={tag} className="badge badge-accent">{tag}</span>
                            ))}
                        </div>
                    )}

                    <div className="booking-card__facts">
                        {listing.district && (
                            <span>
                                <span className="booking-card__fact-label">Ort: </span>
                                {listing.district.number}. Bezirk - {listing.district.name}
                            </span>
                        )}
                        <span>
                            <span className="booking-card__fact-label">Zeitraum: </span>
                            {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                        </span>
                    </div>

                    <Link to={`/users/${person.userId}`} className="booking-card__person-row">
                        <div className="booking-card__person-avatar">{getInitial(person.name)}</div>
                        <span className="booking-card__person-label">
                            {person.prefix} <strong>{person.name}</strong>
                        </span>
                        <TopSitterBadge userId={person.userId} />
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
                </div>
            </div>
                    <TopSitterBadge
                        reviewCount={booking.requester.reviewCount}
                        averageRating={booking.requester.averageRating}
                    />
                </p>
            )}

            {actions && <div className="booking-card__actions">{actions}</div>}
        </div>
    );
}