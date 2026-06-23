import { useState } from 'react';
import { TopicForm } from '../../features/topic-backlog/components/TopicForm/TopicForm';
import { TopicFilter } from '../../features/topic-backlog/components/TopicFilter/TopicFilter';
import { StorageAlerts } from '../../features/topic-backlog/components/StorageAlerts/StorageAlerts';
import { TopicList } from '../../features/topic-backlog/components/TopicList/TopicList';
import { TopicProvider } from '../../features/topic-backlog/context/TopicProvider';
import { useTopics } from '../../features/topic-backlog/hooks/useTopics';
import { filterTopics } from '../../features/topic-backlog/utils/topicOperations';
import styles from './App.module.css';

function TopicBacklog() {
  const { topics, deleteTopic, updateTopicRating, sortOrder, setSortOrder } = useTopics();
  const [filterQuery, setFilterQuery] = useState('');
  const filteredTopics = filterTopics(topics, filterQuery);

  return (
    <div className={styles.app}>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>HyperBytes</h1>
          <p className={styles.subtitle}>Collect and manage discussion topics for your meetings.</p>
        </header>
        <StorageAlerts />
        <TopicForm />
        {topics.length > 0 && <TopicFilter value={filterQuery} onChange={setFilterQuery} />}
        <TopicList
          topics={filteredTopics}
          totalTopicCount={topics.length}
          onDelete={deleteTopic}
          onUpdateRating={updateTopicRating}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />
      </main>
    </div>
  );
}

export function App() {
  return (
    <TopicProvider>
      <TopicBacklog />
    </TopicProvider>
  );
}
