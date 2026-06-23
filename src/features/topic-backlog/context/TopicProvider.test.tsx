import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopicList } from '../components/TopicList/TopicList';
import type { Topic } from '../schemas/topicSchema';
import { clearTopics, loadTopics, saveTopics } from '../storage/topicStorage';
import { useTopics } from '../hooks/useTopics';
import { TopicProvider } from './TopicProvider';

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

function TopicBacklogView() {
  const { topics, deleteTopic, updateTopicRating, sortOrder, setSortOrder } = useTopics();
  return (
    <TopicList
      topics={topics}
      totalTopicCount={topics.length}
      onDelete={deleteTopic}
      onUpdateRating={updateTopicRating}
      sortOrder={sortOrder}
      onSortOrderChange={setSortOrder}
    />
  );
}

describe('TopicProvider', () => {
  beforeEach(() => {
    clearTopics();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(window, 'confirm').mockReturnValue(true);
  });

  it('loads topics sorted newest first', async () => {
    saveTopics([olderTopic, newerTopic]);

    render(
      <TopicProvider>
        <TopicBacklogView />
      </TopicProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Newer topic')).toBeInTheDocument();
    });

    const titles = screen.getAllByRole('heading', { level: 2 }).map((node) => node.textContent);
    expect(titles).toEqual(['Newer topic', 'Older topic']);
  });

  it('removes a topic from storage after confirmed delete', async () => {
    saveTopics([olderTopic, newerTopic]);
    const user = userEvent.setup();

    render(
      <TopicProvider>
        <TopicBacklogView />
      </TopicProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Older topic')).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' });
    await user.click(deleteButtons[1]);

    await waitFor(() => {
      expect(loadTopics().topics).toHaveLength(1);
    });
    expect(loadTopics().topics[0].title).toBe('Newer topic');
  });

  it('reorders topics when sort order changes to oldest first', async () => {
    saveTopics([olderTopic, newerTopic]);
    const user = userEvent.setup();

    render(
      <TopicProvider>
        <TopicBacklogView />
      </TopicProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Newer topic')).toBeInTheDocument();
    });

    await user.selectOptions(screen.getByLabelText('Sort by date'), 'oldest');

    const titles = screen.getAllByRole('heading', { level: 2 }).map((node) => node.textContent);
    expect(titles).toEqual(['Older topic', 'Newer topic']);
  });

  it('updates a topic rating and persists it', async () => {
    saveTopics([olderTopic]);
    const user = userEvent.setup();

    render(
      <TopicProvider>
        <TopicBacklogView />
      </TopicProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Older topic')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: '4 stars' }));

    await waitFor(() => {
      expect(loadTopics().topics[0].rating).toBe(4);
    });
  });

  it('does not update rating when persistence fails', async () => {
    saveTopics([olderTopic]);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    const user = userEvent.setup();

    render(
      <TopicProvider>
        <TopicBacklogView />
      </TopicProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Older topic')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: '4 stars' }));

    expect(loadTopics().topics[0].rating).toBeUndefined();
  });
});
