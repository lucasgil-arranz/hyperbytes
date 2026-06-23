import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Topic } from '../../schemas/topicSchema';
import { TopicList } from './TopicList';

const olderTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  title: 'Older topic',
  description: 'First',
  createdAt: '2026-06-23T08:00:00.000Z',
};

const newerTopic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440002',
  title: 'Newer topic',
  description: 'Second',
  createdAt: '2026-06-23T12:00:00.000Z',
};

describe('TopicList', () => {
  beforeEach(() => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
  });

  it('renders an empty state when there are no topics', () => {
    render(
      <TopicList
        topics={[]}
        totalTopicCount={0}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={vi.fn()}
      />
    );

    expect(screen.getByText('No topics yet')).toBeInTheDocument();
    expect(
      screen.getByText('Add a discussion topic above to start building your backlog.')
    ).toBeInTheDocument();
  });

  it('renders a filtered empty state when no topics match', () => {
    render(
      <TopicList
        topics={[]}
        totalTopicCount={2}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={vi.fn()}
      />
    );

    expect(screen.getByText('No topics match your filter')).toBeInTheDocument();
    expect(
      screen.getByText('Try a different search term or clear the filter to see all topics.')
    ).toBeInTheDocument();
  });

  it('renders topics with creation timestamps', () => {
    render(
      <TopicList
        topics={[newerTopic]}
        totalTopicCount={1}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={vi.fn()}
      />
    );

    expect(screen.getByText('Newer topic')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
    expect(screen.getByRole('time')).toHaveAttribute('datetime', newerTopic.createdAt);
  });

  it('forwards delete when a topic card is confirmed', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(
      <TopicList
        topics={[olderTopic, newerTopic]}
        totalTopicCount={2}
        onDelete={onDelete}
        onUpdateRating={vi.fn()}
        sortOrder="oldest"
        onSortOrderChange={vi.fn()}
      />
    );
    await user.click(screen.getAllByRole('button', { name: 'Delete' })[0]);

    expect(onDelete).toHaveBeenCalledWith(olderTopic.id);
  });

  it('renders a sort control when topics exist', () => {
    render(
      <TopicList
        topics={[newerTopic]}
        totalTopicCount={1}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Sort by date')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Sort by date' })).toHaveValue('newest');
  });

  it('calls onSortOrderChange when the sort option changes', async () => {
    const user = userEvent.setup();
    const onSortOrderChange = vi.fn();

    render(
      <TopicList
        topics={[newerTopic]}
        totalTopicCount={1}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={onSortOrderChange}
      />
    );

    await user.selectOptions(screen.getByLabelText('Sort by date'), 'oldest');

    expect(onSortOrderChange).toHaveBeenCalledWith('oldest');
  });

  it('does not render a sort control when there are no topics', () => {
    render(
      <TopicList
        topics={[]}
        totalTopicCount={0}
        onDelete={vi.fn()}
        onUpdateRating={vi.fn()}
        sortOrder="newest"
        onSortOrderChange={vi.fn()}
      />
    );

    expect(screen.queryByLabelText('Sort by date')).not.toBeInTheDocument();
  });
});
