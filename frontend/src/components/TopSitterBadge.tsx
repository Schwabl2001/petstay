import { getBadgeForStats } from "../utils/badges";

interface Props {
    reviewCount: number;
    averageRating: number;
}

export default function TopSitterBadge({ reviewCount, averageRating }: Props) {
    const badge = getBadgeForStats(reviewCount, averageRating);

    if (!badge) return null;

    return (
        <span
            className={`badge badge-topsitter badge-${badge.id}`}
            title={badge.label}
        >
            {badge.icon} {badge.label}
        </span>
    );
}