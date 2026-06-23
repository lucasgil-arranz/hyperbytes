import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Topic } from '../../schemas/topicSchema';
import { TopicCard } from './TopicCard';

const topic: Topic = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Improve CI pipeline',
  description: 'Review flaky tests',
  createdAt: '2026-06-23T10:00:00.000Z',
};

describe('TopicCard', () => {
  it('renders title, description, creation timestamp, and unrated stars', () => {
    render(<TopicCard topic={topic} onDelete={vi.fn()} onUpdateRating={vi.fn()} />);

    expect(screen.getByText('Improve CI pipeline')).toBeInTheDocument();
    expect(screen.getByText('Review flaky tests')).toBeInTheDocument();
    expect(screen.getByRole('time')).toHaveAttribute('datetime', topic.createdAt);
    expect(screen.getAllByText('☆')).toHaveLength(5);
  });

  it('renders filled stars for a rated topic', () => {
    render(
      <TopicCard topic={{ ...topic, rating: 4 }} onDelete={vi.fn()} onUpdateRating={vi.fn()} />
    );

    expect(screen.getAllByText('★')).toHaveLength(4);
    expect(screen.getAllByText('☆')).toHaveLength(1);
  });

  it('updates rating inline', async () => {
    const user = userEvent.setup();
    const onUpdateRating = vi.fn();

    render(<TopicCard topic={topic} onDelete={vi.fn()} onUpdateRating={onUpdateRating} />);
    await user.click(screen.getByRole('button', { name: '4 stars' }));

    expect(onUpdateRating).toHaveBeenCalledWith(topic.id, 4);
  });

  it('deletes when confirmation is accepted', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(<TopicCard topic={topic} onDelete={onDelete} onUpdateRating={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onDelete).toHaveBeenCalledWith(topic.id);
  });

  it('does not delete when confirmation is rejected', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(false);

    render(<TopicCard topic={topic} onDelete={onDelete} onUpdateRating={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onDelete).not.toHaveBeenCalled();
  });
});
