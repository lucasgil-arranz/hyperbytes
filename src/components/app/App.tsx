import { TopicForm } from '../../features/topic-backlog/components/TopicForm/TopicForm';
import { TopicList } from '../../features/topic-backlog/components/TopicList/TopicList';
import { TopicProvider } from '../../features/topic-backlog/context/TopicProvider';
import { useTopics } from '../../features/topic-backlog/hooks/useTopics';
import styles from './App.module.css';

function TopicBacklog() {
  const { topics, deleteTopic } = useTopics();

  return (
    <div className={styles.app}>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>HyperBytes</h1>
          <p className={styles.subtitle}>Collect and manage discussion topics for your meetings.</p>
        </header>
        <TopicForm />
        <TopicList topics={topics} onDelete={deleteTopic} />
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
