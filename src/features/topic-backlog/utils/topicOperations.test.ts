import { describe, expect, it } from 'vitest';
import type { Topic } from '../schemas/topicSchema';
import { createTopic, sortTopics } from './topicOperations';

const olderTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  title: 'Older topic',
  description: '',
  createdAt: '2026-06-23T08:00:00.000Z',
};

const newerTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440002',
  title: 'Newer topic',
  description: '',
  createdAt: '2026-06-23T12:00:00.000Z',
};

describe('topicOperations', () => {
  it('sorts topics newest first by createdAt', () => {
    expect(sortTopics([olderTopic, newerTopic])).toEqual([newerTopic, olderTopic]);
  });

  it('sorts topics oldest first by createdAt', () => {
    expect(sortTopics([olderTopic, newerTopic], 'oldest')).toEqual([olderTopic, newerTopic]);
  });

  it('creates a topic with id and createdAt', () => {
    const topic = createTopic({ title: 'Test', description: 'Details' });

    expect(topic.title).toBe('Test');
    expect(topic.description).toBe('Details');
    expect(topic.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
    expect(() => new Date(topic.createdAt)).not.toThrow();
  });
});
