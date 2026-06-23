import { topicStorageSchema, topicStorageSchemaV1, type Topic } from '../schemas/topicSchema';

const STORAGE_KEY = 'hyperbytes:topics';

export class TopicStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TopicStorageError';
  }
}

export interface LoadTopicsResult {
  topics: Topic[];
  hadCorruptData: boolean;
}

export function loadTopics(): LoadTopicsResult {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { topics: [], hadCorruptData: false };
    }

    const parsed: unknown = JSON.parse(raw);
    const v2Result = topicStorageSchema.safeParse(parsed);

    if (v2Result.success) {
      return { topics: v2Result.data.topics, hadCorruptData: false };
    }

    const v1Result = topicStorageSchemaV1.safeParse(parsed);

    if (v1Result.success) {
      const topics = v1Result.data.topics;

      try {
        saveTopics(topics);
      } catch {
        // Return migrated topics even if re-save fails (e.g. quota).
      }

      return { topics, hadCorruptData: false };
    }

    if (import.meta.env.DEV) {
      console.warn('Invalid topic storage data, resetting to empty list');
    }
    return { topics: [], hadCorruptData: true };
  } catch {
    if (import.meta.env.DEV) {
      console.warn('Failed to parse topic storage data, resetting to empty list');
    }
    return { topics: [], hadCorruptData: true };
  }
}

export function saveTopics(topics: Topic[]): void {
  const payload = topicStorageSchema.parse({ version: 2, topics });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      throw new TopicStorageError(
        'Storage quota exceeded. Try deleting some topics before adding more.'
      );
    }
    throw error;
  }
}

export function clearTopics(): void {
  localStorage.removeItem(STORAGE_KEY);
}
