import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { clearTopics } from '../../features/topic-backlog/storage/topicStorage';

describe('App', () => {
  beforeEach(() => {
    clearTopics();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('renders the topic backlog shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'HyperBytes' })).toBeInTheDocument();
    expect(screen.getByText('No topics yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add topic' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Filter topics')).not.toBeInTheDocument();
  });

  it('shows a warning when stored topic data is corrupt', () => {
    localStorage.setItem('hyperbytes:topics', '{not-json');

    render(<App />);

    expect(
      screen.getByText(/Saved topics could not be loaded and were reset/i)
    ).toBeInTheDocument();
  });

  it('filters topics as the user types and restores all when cleared', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Title'), 'API design');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));
    await user.type(screen.getByLabelText('Title'), 'Sprint planning');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(screen.getByText('API design')).toBeInTheDocument();
      expect(screen.getByText('Sprint planning')).toBeInTheDocument();
    });

    const filterInput = screen.getByLabelText('Filter topics');
    await user.type(filterInput, 'api');

    expect(screen.getByText('API design')).toBeInTheDocument();
    expect(screen.queryByText('Sprint planning')).not.toBeInTheDocument();

    await user.clear(filterInput);

    expect(screen.getByText('API design')).toBeInTheDocument();
    expect(screen.getByText('Sprint planning')).toBeInTheDocument();
  });

  it('shows a filtered empty state when no topics match', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Title'), 'API design');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(screen.getByText('API design')).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText('Filter topics'), 'missing');

    expect(screen.getByText('No topics match your filter')).toBeInTheDocument();
    expect(screen.queryByText('API design')).not.toBeInTheDocument();
  });

  it('creates a topic with a star rating', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Title'), 'High priority');
    await user.click(screen.getByRole('button', { name: '5 stars' }));
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(screen.getByText('High priority')).toBeInTheDocument();
    });
    expect(screen.getAllByText('★')).toHaveLength(5);
  });

  it('updates a topic rating inline', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Title'), 'Discuss roadmap');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(screen.getByText('Discuss roadmap')).toBeInTheDocument();
    });

    const cardRating = screen.getAllByRole('group', { name: 'Topic rating' })[1];
    await user.click(within(cardRating).getByRole('button', { name: '3 stars' }));

    await waitFor(() => {
      expect(screen.getAllByText('★')).toHaveLength(3);
    });
  });
});
