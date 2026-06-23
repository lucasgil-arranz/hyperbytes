import type { Topic } from '../../schemas/topicSchema';
import type { TopicSortOrder } from '../../utils/topicOperations';
import { TopicCard } from '../TopicCard/TopicCard';
import styles from './TopicList.module.css';

export interface TopicListProps {
  topics: Topic[];
  onDelete: (id: string) => void;
  sortOrder: TopicSortOrder;
  onSortOrderChange: (order: TopicSortOrder) => void;
}

export function TopicList({ topics, onDelete, sortOrder, onSortOrderChange }: TopicListProps) {
  if (topics.length === 0) {
    return (
      <section className={styles.empty} aria-label="Topic backlog">
        <h2 className={styles.emptyTitle}>No topics yet</h2>
        <p>Add a discussion topic above to start building your backlog.</p>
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
            <TopicCard topic={topic} onDelete={onDelete} />
          </li>
        ))}
      </ul>
    </section>
  );
}
