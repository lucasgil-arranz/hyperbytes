import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CreateTopicInput, Topic } from '../schemas/topicSchema';
import { loadTopics, saveTopics, TopicStorageError } from '../storage/topicStorage';
import {
  createTopic,
  sortTopics,
  updateTopicRating as applyTopicRating,
  type TopicSortOrder,
} from '../utils/topicOperations';
import { TopicContext } from './TopicContext';

const CORRUPT_DATA_WARNING =
  'Saved topics could not be loaded and were reset. Your previous backlog may have been corrupted.';

export interface TopicProviderProps {
  children: ReactNode;
}

export function TopicProvider({ children }: TopicProviderProps) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [sortOrder, setSortOrder] = useState<TopicSortOrder>('newest');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const topicsRef = useRef<Topic[]>([]);

  const sortedTopics = useMemo(() => sortTopics(topics, sortOrder), [topics, sortOrder]);

  useEffect(() => {
    const { topics: loadedTopics, hadCorruptData } = loadTopics();
    topicsRef.current = loadedTopics;
    setTopics(loadedTopics);

    if (hadCorruptData) {
      setStorageWarning(CORRUPT_DATA_WARNING);
    }
  }, []);

  const persistTopics = useCallback((next: Topic[]): boolean => {
    try {
      saveTopics(next);
      setStorageError(null);
      return true;
    } catch (error) {
      if (error instanceof TopicStorageError) {
        setStorageError(error.message);
      }
      return false;
    }
  }, []);

  const addTopic = useCallback(
    (input: CreateTopicInput) => {
      const next = [...topicsRef.current, createTopic(input)];
      if (persistTopics(next)) {
        topicsRef.current = next;
        setTopics(next);
      }
    },
    [persistTopics]
  );

  const deleteTopic = useCallback(
    (id: string) => {
      const next = topicsRef.current.filter((topic) => topic.id !== id);
      if (persistTopics(next)) {
        topicsRef.current = next;
        setTopics(next);
      }
    },
    [persistTopics]
  );

  const updateTopicRating = useCallback(
    (id: string, rating: number | undefined) => {
      const next = topicsRef.current.map((topic) =>
        topic.id === id ? applyTopicRating(topic, rating) : topic
      );
      if (persistTopics(next)) {
        topicsRef.current = next;
        setTopics(next);
      }
    },
    [persistTopics]
  );

  const clearStorageWarning = useCallback(() => {
    setStorageWarning(null);
  }, []);

  const clearStorageError = useCallback(() => {
    setStorageError(null);
  }, []);

  return (
    <TopicContext.Provider
      value={{
        topics: sortedTopics,
        sortOrder,
        setSortOrder,
        addTopic,
        deleteTopic,
        updateTopicRating,
        storageWarning,
        storageError,
        clearStorageWarning,
        clearStorageError,
      }}
    >
      {children}
    </TopicContext.Provider>
  );
}
