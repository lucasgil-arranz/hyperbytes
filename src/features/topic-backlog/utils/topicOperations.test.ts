import { describe, expect, it } from 'vitest';
import type { Topic } from '../schemas/topicSchema';
import { createTopic, filterTopics, sortTopics } from './topicOperations';

const olderTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  title: 'Older topic',
  description: 'First discussion',
  createdAt: '2026-06-23T08:00:00.000Z',
};

const newerTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440002',
  title: 'Newer topic',
  description: 'Second discussion',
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

  it('returns all topics when the filter query is empty or whitespace', () => {
    const topics = [olderTopic, newerTopic];

    expect(filterTopics(topics, '')).toEqual(topics);
    expect(filterTopics(topics, '   ')).toEqual(topics);
  });

  it('filters topics by title', () => {
    expect(filterTopics([olderTopic, newerTopic], 'older')).toEqual([olderTopic]);
  });

  it('filters topics by description', () => {
    expect(filterTopics([olderTopic, newerTopic], 'second')).toEqual([newerTopic]);
  });

  it('returns no topics when nothing matches', () => {
    expect(filterTopics([olderTopic, newerTopic], 'missing')).toEqual([]);
  });

  it('matches filter text case-insensitively', () => {
    expect(filterTopics([olderTopic, newerTopic], 'OLDER')).toEqual([olderTopic]);
    expect(filterTopics([olderTopic, newerTopic], 'Second')).toEqual([newerTopic]);
  });
});
