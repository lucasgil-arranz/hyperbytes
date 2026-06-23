import type { CreateTopicInput, Topic } from '../schemas/topicSchema';

export function sortTopics(topics: Topic[]): Topic[] {
  return [...topics].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createTopic(input: CreateTopicInput): Topic {
  return {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    createdAt: new Date().toISOString(),
  };
}
