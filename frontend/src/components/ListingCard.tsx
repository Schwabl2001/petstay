interface ListingCardProps {
  listing: {
    listingId: number;
    startDate: string;
    endDate: string;
    location: string;
    image?: string;
    petType?: {
      type: string;
    };

    characterTags?: string[];
  };
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <div className="card card-hover listing-card">

      <div className="listing-card__image">
        {listing.image ? <img src={listing.image} alt="Tier" /> : "🐾"}
        🐾
      </div>

      <div className="listing-card__body">

        <h3>
          {listing.petType?.type || "Tierart unbekannt"}
        </h3>

        <p className="text-muted">
          Ort: {listing.location || "Kein Ort angegeben"}
        </p>

        <p className="text-muted">
          {listing.startDate} - {listing.endDate}
        </p>

                {listing.characterTags && listing.characterTags.length > 0 && (
          <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
            {listing.characterTags.map((tag) => (
              <span key={tag} className="badge badge-accent">
                {tag}
              </span>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}