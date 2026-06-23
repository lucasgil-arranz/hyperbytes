import { StarRating } from '../StarRating/StarRating';
import type { Topic } from '../../schemas/topicSchema';
import styles from './TopicCard.module.css';

export interface TopicCardProps {
  topic: Topic;
  onDelete: (id: string) => void;
  onUpdateRating: (id: string, rating: number | undefined) => void;
}

function formatCreatedAt(isoDate: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(isoDate));
}

export function TopicCard({ topic, onDelete, onUpdateRating }: TopicCardProps) {
  const handleDelete = () => {
    if (window.confirm(`Delete "${topic.title}"?`)) {
      onDelete(topic.id);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>{topic.title}</h2>
          <div className={styles.meta}>
            <StarRating
              value={topic.rating}
              onChange={(rating) => onUpdateRating(topic.id, rating)}
              label="Topic rating"
            />
            <time className={styles.createdAt} dateTime={topic.createdAt}>
              {formatCreatedAt(topic.createdAt)}
            </time>
          </div>
        </div>
        <button type="button" className={styles.delete} onClick={handleDelete}>
          Delete
        </button>
      </div>
      {topic.description && <p className={styles.description}>{topic.description}</p>}
    </article>
  );
}
