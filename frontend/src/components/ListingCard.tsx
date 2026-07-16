import type { Listing, User } from '../types/Index'
import TopSitterBadge from './TopSitterBadge'

interface Props {
  listing: Listing
  currentUser: User | null
  onBook?: (listingId: number) => void
  isBooked?: boolean
}

export default function ListingCard({ listing, currentUser, onBook, isBooked }: Props) {
  return (
    <div className="card card-hover listing-card">

      <div className="flex gap-sm" style={{ marginBottom: "0.5rem" }}>
        {listing.active ? (
          <span className="badge badge-accent" style={{ background: "#4caf50", color: "white" }}>
            Aktiv
          </span>
        ) : (
          <span className="badge badge-accent" style={{ background: "#9e9e9e", color: "white" }}>
            Inaktiv
          </span>
        )}
      </div>
      <div className="listing-card__image">
        🐾
      </div>

      <div className="listing-card__body">

        <h3>
          {listing.petName}
        </h3>
        <p className="text-muted">
          Tierart: {listing.petType.type}</p>


        {listing.breed && (
          <p className="text-muted">Rasse: {listing.breed.name}</p>
        )}

        {listing.customBreed && (
          <p className="text-muted">Rasse: {listing.customBreed}</p>
        )}

        {listing.traits && listing.traits.length > 0 && (
          <div className="flex gap-sm" style={{ flexWrap: "wrap" }}>
            {listing.traits.map((tag) => (
              <span key={tag} className="badge badge-accent">{tag}</span>
            ))}
          </div>
        )}

        {listing.image && (
          <img
            src={listing.image}
            alt={listing.petName}
            style={{ width: "300px", height: "200px", objectFit: "cover", borderRadius: "8px" }}
          />
        )}

        <p className="text-muted">
          Ort: {listing.location}
        </p>

        <p className="text-muted">
          Von: {listing.startDate}
        </p>
        <p className="text-muted">
          Bis: {listing.endDate}
        </p>

        <p className="text-muted" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          Anzeige geschalten von: {listing.owner.username}
          <TopSitterBadge userId={listing.owner.userId} />
        </p>

        {currentUser && listing.owner?.username !== currentUser.username && (
          <button
            className={isBooked || !listing.active ? "btn btn-outline" : "btn btn-primary"}
            style={{ marginTop: "1rem" }}
            onClick={() => !isBooked && listing.active && onBook?.(listing.listingId)}
            disabled={isBooked || !listing.active}
          >
            {isBooked ? "Angefragt ✓" : !listing.active ? "Nicht verfügbar" : "Anfragen"}
          </button>
        )}

      </div>

    </div>
  )
}