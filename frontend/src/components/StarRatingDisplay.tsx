interface Props {
    rating: number;
    size?: string;
}

export default function StarRatingDisplay({ rating, size = "1.2rem" }: Props) {
    return (
        <span style={{ fontSize: size, lineHeight: 1 }}>
            {[1, 2, 3, 4, 5].map(star => (
                <span
                    key={star}
                    style={{ color: rating >= star ? "var(--color-accent)" : "var(--color-border)" }}
                >
                    ★
                </span>
            ))}
        </span>
    );
}