import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { CreateTopicInput, Topic } from '../schemas/topicSchema';
import { loadTopics, saveTopics, TopicStorageError } from '../storage/topicStorage';
import { createTopic, sortTopics } from '../utils/topicOperations';
import { TopicContext } from './TopicContext';

const CORRUPT_DATA_WARNING =
  'Saved topics could not be loaded and were reset. Your previous backlog may have been corrupted.';

export interface TopicProviderProps {
  children: ReactNode;
}

export function TopicProvider({ children }: TopicProviderProps) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const topicsRef = useRef<Topic[]>([]);

  useEffect(() => {
    const { topics: loadedTopics, hadCorruptData } = loadTopics();
    const sorted = sortTopics(loadedTopics);
    topicsRef.current = sorted;
    setTopics(sorted);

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
      const next = sortTopics([...topicsRef.current, createTopic(input)]);
      if (persistTopics(next)) {
        topicsRef.current = next;
        setTopics(next);
      }
    },
    [persistTopics]
  );

  const deleteTopic = useCallback(
    (id: string) => {
      const next = sortTopics(topicsRef.current.filter((topic) => topic.id !== id));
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
        topics,
        addTopic,
        deleteTopic,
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
