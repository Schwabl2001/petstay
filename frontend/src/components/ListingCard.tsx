import type { Listing } from '../types/Index'

interface Props {
  listing: Listing
}

export default function ListingCard({ listing }: Props) {
  return (
    <div className="card card-hover listing-card">

      <div className="listing-card__image">
        🐾
      </div>

      <div className="listing-card__body">

        <h3>
          {listing.tierart} - {listing.rasse}
        </h3>

        <p className="text-muted">
          Ort: {listing.ort}
        </p>

        <p className="text-muted">
          {listing.startDate} - {listing.endDate}
        </p>

        <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
          {listing.charakterTags.map((tag) => (
            <span key={tag} className="badge badge-accent">
              {tag}
            </span>
          ))}
        </div>

      </div>

    </div>
  )
}