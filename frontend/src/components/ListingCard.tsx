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
          <TopSitterBadge
            reviewCount={listing.owner.reviewCount}
            averageRating={listing.owner.averageRating}
          />
        </p>

        {currentUser && listing.owner?.username !== currentUser.username && (
          <button
            className={isBooked ? "btn btn-outline" : "btn btn-primary"}
            style={{ marginTop: "1rem" }}
            onClick={() => !isBooked && onBook?.(listing.listingId)}
            disabled={isBooked}
          >
            {isBooked ? "Angefragt ✓" : "Anfragen"}
          </button>
        )}

      </div>

    </div>
  )
}