import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Topic } from '../../schemas/topicSchema';
import { TopicList } from './TopicList';

const topics: Topic[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    title: 'Improve CI pipeline',
    description: 'Review flaky tests',
    createdAt: '2026-06-23T10:00:00.000Z',
  },
];

describe('TopicList', () => {
  it('renders an empty state when there are no topics', () => {
    render(<TopicList topics={[]} onDelete={vi.fn()} />);

    expect(screen.getByText('No topics yet')).toBeInTheDocument();
    expect(
      screen.getByText('Add a discussion topic above to start building your backlog.')
    ).toBeInTheDocument();
  });

  it('renders topics', () => {
    render(<TopicList topics={topics} onDelete={vi.fn()} />);

    expect(screen.getByText('Improve CI pipeline')).toBeInTheDocument();
    expect(screen.getByText('Review flaky tests')).toBeInTheDocument();
    expect(screen.getByRole('time')).toHaveAttribute('datetime', topics[0].createdAt);
  });
});
