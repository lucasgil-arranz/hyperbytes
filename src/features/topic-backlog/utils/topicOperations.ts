import type { CreateTopicInput, Topic } from '../schemas/topicSchema';

export type TopicSortOrder = 'newest' | 'oldest';

export function sortTopics(topics: Topic[], order: TopicSortOrder = 'newest'): Topic[] {
  return [...topics].sort((a, b) => {
    const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return order === 'newest' ? -diff : diff;
  });
}

export function createTopic(input: CreateTopicInput): Topic {
  return {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    createdAt: new Date().toISOString(),
  };
}
