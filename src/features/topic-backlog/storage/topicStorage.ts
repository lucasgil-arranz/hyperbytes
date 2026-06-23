import { topicStorageSchema, type Topic } from '../schemas/topicSchema';

const STORAGE_KEY = 'hyperbytes:topics';

export function loadTopics(): Topic[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    const result = topicStorageSchema.safeParse(parsed);

    if (!result.success) {
      if (import.meta.env.DEV) {
        console.warn('Invalid topic storage data, resetting to empty list', result.error);
      }
      return [];
    }

    return result.data.topics;
  } catch {
    if (import.meta.env.DEV) {
      console.warn('Failed to parse topic storage data, resetting to empty list');
    }
    return [];
  }
}

export function saveTopics(topics: Topic[]): void {
  const payload = topicStorageSchema.parse({ version: 1, topics });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function clearTopics(): void {
  localStorage.removeItem(STORAGE_KEY);
}
