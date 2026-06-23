import { createContext } from 'react';
import type { CreateTopicInput, Topic } from '../schemas/topicSchema';

export interface TopicContextValue {
  topics: Topic[];
  addTopic: (input: CreateTopicInput) => void;
  deleteTopic: (id: string) => void;
}

export const TopicContext = createContext<TopicContextValue | null>(null);
