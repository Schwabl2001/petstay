import { useEffect, useState } from "react";
import { fetchReviewStats } from "../services/reviewStats";
import { getBadgeForStats, type BadgeTier } from "../utils/badges";

interface Props {
    userId: number;
}

export default function TopSitterBadge({ userId }: Props) {
    const [badge, setBadge] = useState<BadgeTier | null>(null);

    useEffect(() => {
        let active = true;

        fetchReviewStats(userId)
            .then(stats => {
                if (active) {
                    setBadge(getBadgeForStats(stats.reviewCount, stats.averageRating));
                }
            })
            .catch(() => {
                if (active) setBadge(null);
            });

        return () => {
            active = false;
        };
    }, [userId]);

    if (!badge) return null;

    return (
        <span
            className={`badge badge-topsitter badge-${badge.id}`}
            title={`${badge.label}`}
        >
            {badge.icon} {badge.label}
        </span>
    );
}