import styles from './StarRating.module.css';

export interface StarRatingProps {
  value: number | undefined;
  onChange: (rating: number | undefined) => void;
  label?: string;
}

const STARS = [1, 2, 3, 4, 5] as const;

export function StarRating({ value, onChange, label = 'Rating' }: StarRatingProps) {
  const handleSelect = (star: number) => {
    onChange(value === star ? undefined : star);
  };

  return (
    <div className={styles.root} role="group" aria-label={label}>
      {STARS.map((star) => {
        const filled = value !== undefined && star <= value;

        return (
          <button
            key={star}
            type="button"
            className={styles.star}
            data-filled={filled ? 'true' : 'false'}
            aria-label={`${star} star${star === 1 ? '' : 's'}`}
            aria-pressed={value === star}
            onClick={() => handleSelect(star)}
          >
            <span aria-hidden="true">{filled ? '★' : '☆'}</span>
          </button>
        );
      })}
    </div>
  );
}
