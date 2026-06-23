import type { Topic } from '../../schemas/topicSchema';
import { TopicCard } from '../TopicCard/TopicCard';
import styles from './TopicList.module.css';

export interface TopicListProps {
  topics: Topic[];
  onDelete: (id: string) => void;
}

export function TopicList({ topics, onDelete }: TopicListProps) {
  if (topics.length === 0) {
    return (
      <section className={styles.empty} aria-label="Topic backlog">
        <h2 className={styles.emptyTitle}>No topics yet</h2>
        <p>Add a discussion topic above to start building your backlog.</p>
      </section>
    );
  }

  return (
    <ul className={styles.list} aria-label="Topic backlog">
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicCard topic={topic} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
