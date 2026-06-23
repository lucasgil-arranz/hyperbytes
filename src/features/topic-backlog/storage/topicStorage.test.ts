import { describe, expect, it, beforeEach, vi } from 'vitest';
import type { Topic } from '../schemas/topicSchema';
import { clearTopics, loadTopics, saveTopics, TopicStorageError } from './topicStorage';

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

  it('returns an empty result when storage is empty', () => {
    expect(loadTopics()).toEqual({ topics: [], hadCorruptData: false });
  });

  it('saves and loads topics', () => {
    saveTopics([sampleTopic]);
    expect(loadTopics()).toEqual({ topics: [sampleTopic], hadCorruptData: false });
  });

  it('flags corrupt JSON', () => {
    localStorage.setItem('hyperbytes:topics', '{not-json');
    expect(loadTopics()).toEqual({ topics: [], hadCorruptData: true });
  });

  it('flags invalid schema data', () => {
    localStorage.setItem(
      'hyperbytes:topics',
      JSON.stringify({ version: 1, topics: [{ id: 'bad', title: '' }] })
    );
    expect(loadTopics()).toEqual({ topics: [], hadCorruptData: true });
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

  it('throws TopicStorageError when quota is exceeded', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    expect(() => saveTopics([sampleTopic])).toThrow(TopicStorageError);
  });
});
