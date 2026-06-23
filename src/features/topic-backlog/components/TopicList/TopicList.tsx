import type { Topic } from '../../schemas/topicSchema';
import type { TopicSortOrder } from '../../utils/topicOperations';
import { TopicCard } from '../TopicCard/TopicCard';
import styles from './TopicList.module.css';

export interface TopicListProps {
  topics: Topic[];
  totalTopicCount: number;
  onDelete: (id: string) => void;
  onUpdateRating: (id: string, rating: number | undefined) => void;
  sortOrder: TopicSortOrder;
  onSortOrderChange: (order: TopicSortOrder) => void;
}

export function TopicList({
  topics,
  totalTopicCount,
  onDelete,
  onUpdateRating,
  sortOrder,
  onSortOrderChange,
}: TopicListProps) {
  if (totalTopicCount === 0) {
    return (
      <section className={styles.empty} aria-label="Topic backlog">
        <h2 className={styles.emptyTitle}>No topics yet</h2>
        <p>Add a discussion topic above to start building your backlog.</p>
      </section>
    );
  }

  if (topics.length === 0) {
    return (
      <section className={styles.empty} aria-label="Topic backlog">
        <h2 className={styles.emptyTitle}>No topics match your filter</h2>
        <p>Try a different search term or clear the filter to see all topics.</p>
      </section>
    );
  }

  return (
    <section aria-label="Topic backlog">
      <div className={styles.toolbar}>
        <label className={styles.sortLabel} htmlFor="topic-sort">
          Sort by date
        </label>
        <select
          id="topic-sort"
          className={styles.sortSelect}
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value as TopicSortOrder)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <ul className={styles.list}>
        {topics.map((topic) => (
          <li key={topic.id}>
            <TopicCard topic={topic} onDelete={onDelete} onUpdateRating={onUpdateRating} />
          </li>
        ))}
      </ul>
    </section>
  );
}
