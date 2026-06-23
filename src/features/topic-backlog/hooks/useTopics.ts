import { useContext } from 'react';
import type { TopicContextValue } from '../context/TopicContext';
import { TopicContext } from '../context/TopicContext';

export function useTopics(): TopicContextValue {
  const context = useContext(TopicContext);

  if (!context) {
    throw new Error('useTopics must be used within a TopicProvider');
  }

  return context;
}
