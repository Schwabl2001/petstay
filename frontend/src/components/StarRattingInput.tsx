import { useState } from "react";

interface Props {
    value: number;
    onChange: (value: number) => void;
}

export default function StarRatingInput({ value, onChange }: Props) {
    const [hovered, setHovered] = useState(0);

    return (
        <div style={{ display: "flex", gap: "0.25rem" }}>
            {[1, 2, 3, 4, 5].map(star => (
                <span
                    key={star}
                    onClick={() => onChange(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    style={{
                        cursor: "pointer",
                        fontSize: "1.8rem",
                        lineHeight: 1,
                        color: (hovered || value) >= star ? "var(--color-accent)" : "var(--color-border)",
                        transition: "color 0.15s ease"
                    }}
                    role="button"
                    aria-label={`${star} Sterne`}
                >
                    ★
                </span>
            ))}
        </div>
    );
}