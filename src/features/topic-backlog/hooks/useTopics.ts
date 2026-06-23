import { useContext } from 'react';
import { TopicContext } from '../context/TopicContext';

export function useTopics() {
  const context = useContext(TopicContext);

  if (!context) {
    throw new Error('useTopics must be used within a TopicProvider');
  }

  return context;
}
