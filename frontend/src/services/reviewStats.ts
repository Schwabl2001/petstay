import { fetchReviewsForUser } from "./api";

export interface ReviewStats {
    reviewCount: number;
    averageRating: number;
}

// Modul-Cache mit kurzem Zeitlimit: mehrere Badges für denselben User auf
// derselben Seite (z.B. Suchergebnisse) lösen dadurch nur einen einzigen
// Request aus, aber der Stand veraltet nicht dauerhaft, falls irgendwo eine
// neue Bewertung abgegeben wird, ohne dass invalidateReviewStats() greift
// (z.B. weil die Bewertung in einem anderen Tab/Account abgegeben wurde).
const CACHE_TTL_MS = 15000;
const statsCache = new Map<number, { promise: Promise<ReviewStats>; timestamp: number }>();

export function fetchReviewStats(userId: number): Promise<ReviewStats> {
    const cached = statsCache.get(userId);
    const now = Date.now();
    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
        return cached.promise;
    }

    const promise = fetchReviewsForUser(userId)
        .then(reviews => {
            const reviewCount = reviews.length;
            const averageRating = reviewCount > 0
                ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
                : 0;
            return { reviewCount, averageRating };
        })
        .catch(err => {
            statsCache.delete(userId); // bei Fehler nicht dauerhaft cachen
            console.error(`Bewertungsstatistik für User ${userId} konnte nicht geladen werden`, err);
            throw err;
        });

    statsCache.set(userId, { promise, timestamp: now });
    return promise;
}

// Nach dem Abgeben einer neuen Bewertung aufrufen, damit der Badge
// sofort aktuell ist, ohne auf das TTL-Ablaufen warten zu müssen.
export function invalidateReviewStats(userId: number) {
    statsCache.delete(userId);
}