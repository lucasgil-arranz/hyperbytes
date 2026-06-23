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
  it('renders title, description, and creation timestamp', () => {
    render(<TopicCard topic={topic} onDelete={vi.fn()} />);

    expect(screen.getByText('Improve CI pipeline')).toBeInTheDocument();
    expect(screen.getByText('Review flaky tests')).toBeInTheDocument();
    expect(screen.getByRole('time')).toHaveAttribute('datetime', topic.createdAt);
  });

  it('deletes when confirmation is accepted', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(<TopicCard topic={topic} onDelete={onDelete} />);
    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onDelete).toHaveBeenCalledWith(topic.id);
  });

  it('does not delete when confirmation is rejected', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(false);

    render(<TopicCard topic={topic} onDelete={onDelete} />);
    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onDelete).not.toHaveBeenCalled();
  });
});
