import { useCallback, useEffect, useState, type ReactNode } from 'react';
import type { CreateTopicInput, Topic } from '../schemas/topicSchema';
import { loadTopics, saveTopics } from '../storage/topicStorage';
import { TopicContext } from './TopicContext';

function sortTopics(topics: Topic[]): Topic[] {
  return [...topics].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

function createTopic(input: CreateTopicInput): Topic {
  return {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    createdAt: new Date().toISOString(),
  };
}

export function TopicProvider({ children }: { children: ReactNode }) {
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    setTopics(sortTopics(loadTopics()));
  }, []);

  const addTopic = useCallback((input: CreateTopicInput) => {
    setTopics((prev) => {
      const next = sortTopics([...prev, createTopic(input)]);
      saveTopics(next);
      return next;
    });
  }, []);

  const deleteTopic = useCallback((id: string) => {
    setTopics((prev) => {
      const next = sortTopics(prev.filter((topic) => topic.id !== id));
      saveTopics(next);
      return next;
    });
  }, []);

  return (
    <TopicContext.Provider value={{ topics, addTopic, deleteTopic }}>
      {children}
    </TopicContext.Provider>
  );
}
