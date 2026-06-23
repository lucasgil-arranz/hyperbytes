import styles from './TopicFilter.module.css';

export interface TopicFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export function TopicFilter({ value, onChange }: TopicFilterProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="topic-filter">
        Filter topics
      </label>
      <input
        id="topic-filter"
        className={styles.input}
        type="search"
        placeholder="Filter topics…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
