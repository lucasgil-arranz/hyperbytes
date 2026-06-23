import { render, screen } from '@testing-library/react';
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
  });

  it('shows a warning when stored topic data is corrupt', () => {
    localStorage.setItem('hyperbytes:topics', '{not-json');

    render(<App />);

    expect(
      screen.getByText(/Saved topics could not be loaded and were reset/i)
    ).toBeInTheDocument();
  });
});
