import type { CreateTopicInput, Topic } from '../schemas/topicSchema';

export type TopicSortOrder = 'newest' | 'oldest';

export function sortTopics(topics: Topic[], order: TopicSortOrder = 'newest'): Topic[] {
  return [...topics].sort((a, b) => {
    const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return order === 'newest' ? -diff : diff;
  });
}

export function createTopic(input: CreateTopicInput): Topic {
  const topic: Topic = {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    createdAt: new Date().toISOString(),
  };

  if (input.rating !== undefined) {
    topic.rating = input.rating;
  }

  return topic;
}

export function updateTopicRating(topic: Topic, rating: number | undefined): Topic {
  if (rating === undefined) {
    return {
      id: topic.id,
      title: topic.title,
      description: topic.description,
      createdAt: topic.createdAt,
    };
  }

  return { ...topic, rating };
}

export function filterTopics(topics: Topic[], query: string): Topic[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return topics;
  }

  return topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(normalized) ||
      topic.description.toLowerCase().includes(normalized)
  );
}
