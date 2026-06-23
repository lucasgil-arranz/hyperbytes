import { topicStorageSchema, type Topic } from '../schemas/topicSchema';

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
    const result = topicStorageSchema.safeParse(parsed);

    if (!result.success) {
      if (import.meta.env.DEV) {
        console.warn('Invalid topic storage data, resetting to empty list', result.error);
      }
      return { topics: [], hadCorruptData: true };
    }

    return { topics: result.data.topics, hadCorruptData: false };
  } catch {
    if (import.meta.env.DEV) {
      console.warn('Failed to parse topic storage data, resetting to empty list');
    }
    return { topics: [], hadCorruptData: true };
  }
}

export function saveTopics(topics: Topic[]): void {
  const payload = topicStorageSchema.parse({ version: 1, topics });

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
