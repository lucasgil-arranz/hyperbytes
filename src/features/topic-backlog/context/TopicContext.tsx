import { createContext } from 'react';
import type { CreateTopicInput, Topic } from '../schemas/topicSchema';
import type { TopicSortOrder } from '../utils/topicOperations';

export interface TopicContextValue {
  topics: Topic[];
  sortOrder: TopicSortOrder;
  setSortOrder: (order: TopicSortOrder) => void;
  addTopic: (input: CreateTopicInput) => void;
  deleteTopic: (id: string) => void;
  updateTopicRating: (id: string, rating: number | undefined) => void;
  storageWarning: string | null;
  storageError: string | null;
  clearStorageWarning: () => void;
  clearStorageError: () => void;
}

export const TopicContext = createContext<TopicContextValue | null>(null);
