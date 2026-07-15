// Konfiguration der Sitter-Badges.
// Neue Stufen können hier einfach ergänzt werden.
// Wichtig: von der höchsten zur niedrigsten Stufe sortieren,
// damit getBadgeForStats() die höchste zutreffende Stufe zurückgibt.
export interface BadgeTier {
    id: string;
    label: string;
    icon: string;
    minReviews: number;
    minAverage: number;
}

export const BADGE_TIERS: BadgeTier[] = [
    {
        id: "legendary",
        label: "Legendärer Sitter",
        icon: "🏆",
        minReviews: 100,
        minAverage: 3.5,
    },
    {
        id: "top",
        label: "Topsitter",
        icon: "⭐",
        minReviews: 5,
        minAverage: 3.5,
    },
];

export function getBadgeForStats(reviewCount: number, averageRating: number): BadgeTier | null {
    return BADGE_TIERS.find(
        tier => reviewCount >= tier.minReviews && averageRating >= tier.minAverage
    ) ?? null;
}