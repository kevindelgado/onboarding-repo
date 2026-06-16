import { useState } from 'react';

interface StarRatingProps {
  rating: number;
  ratingCount?: number;
  onRate?: (rating: number) => void;
  size?: number;
  showValue?: boolean;
  label?: string;
}

export function StarRating({
  rating,
  ratingCount,
  onRate,
  size = 18,
  showValue = true,
  label = 'Product rating',
}: StarRatingProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const isInteractive = Boolean(onRate);
  const displayRating = hoveredRating || rating;
  const roundedRating = Math.round(displayRating);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} aria-label={label}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= roundedRating;

          return (
            <button
              key={star}
              type="button"
              onClick={() => onRate?.(star)}
              onMouseEnter={() => isInteractive && setHoveredRating(star)}
              onMouseLeave={() => isInteractive && setHoveredRating(0)}
              aria-label={isInteractive ? `Rate ${star} stars` : `${rating.toFixed(1)} out of 5 stars`}
              disabled={!isInteractive}
              style={{
                appearance: 'none',
                background: 'transparent',
                border: 'none',
                color: isFilled ? '#E07A5F' : '#D8D2CC',
                cursor: isInteractive ? 'pointer' : 'default',
                fontSize: `${size}px`,
                lineHeight: 1,
                padding: isInteractive ? '2px' : 0,
              }}
            >
              ★
            </button>
          );
        })}
      </div>
      {showValue && (
        <span style={{ color: '#6B6B6B', fontSize: '14px', fontWeight: '500' }}>
          {rating.toFixed(1)}
          {typeof ratingCount === 'number' && ` (${ratingCount})`}
        </span>
      )}
    </div>
  );
}
