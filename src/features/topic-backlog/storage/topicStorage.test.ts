import { describe, expect, it, beforeEach, vi } from 'vitest';
import type { Topic } from '../schemas/topicSchema';
import { clearTopics, loadTopics, saveTopics } from './topicStorage';

const sampleTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Refactor auth module',
  description: 'Discuss migration plan',
  createdAt: '2026-06-23T10:00:00.000Z',
};

describe('topicStorage', () => {
  beforeEach(() => {
    clearTopics();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('returns an empty list when storage is empty', () => {
    expect(loadTopics()).toEqual([]);
  });

  it('saves and loads topics', () => {
    saveTopics([sampleTopic]);
    expect(loadTopics()).toEqual([sampleTopic]);
  });

  it('returns an empty list for corrupt JSON', () => {
    localStorage.setItem('hyperbytes:topics', '{not-json');
    expect(loadTopics()).toEqual([]);
  });

  it('returns an empty list for invalid schema data', () => {
    localStorage.setItem(
      'hyperbytes:topics',
      JSON.stringify({ version: 1, topics: [{ id: 'bad', title: '' }] })
    );
    expect(loadTopics()).toEqual([]);
  });

  it('rejects saving invalid topics', () => {
    expect(() =>
      saveTopics([
        {
          id: 'not-a-uuid',
          title: 'Test',
          description: '',
          createdAt: 'invalid-date',
        },
      ])
    ).toThrow();
  });
});
