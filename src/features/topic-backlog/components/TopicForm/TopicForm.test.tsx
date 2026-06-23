import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { StorageAlerts } from '../StorageAlerts/StorageAlerts';
import { TopicProvider } from '../../context/TopicProvider';
import { clearTopics, loadTopics } from '../../storage/topicStorage';
import { TopicForm } from './TopicForm';

function renderTopicForm() {
  return render(
    <TopicProvider>
      <StorageAlerts />
      <TopicForm />
    </TopicProvider>
  );
}

describe('TopicForm', () => {
  beforeEach(() => {
    clearTopics();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('creates a topic on valid submit', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.type(screen.getByLabelText('Title'), 'New topic');
    await user.type(screen.getByLabelText('Description'), 'Some details');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(loadTopics().topics).toHaveLength(1);
    });
    expect(loadTopics().topics[0]).toMatchObject({
      title: 'New topic',
      description: 'Some details',
    });
    expect(screen.getByLabelText('Title')).toHaveValue('');
  });

  it('creates a topic with a rating', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.type(screen.getByLabelText('Title'), 'Priority topic');
    await user.click(screen.getByRole('button', { name: '5 stars' }));
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(loadTopics().topics).toHaveLength(1);
    });
    expect(loadTopics().topics[0]).toMatchObject({
      title: 'Priority topic',
      rating: 5,
    });
  });

  it('creates an unrated topic when no stars are selected', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.type(screen.getByLabelText('Title'), 'Unrated topic');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    await waitFor(() => {
      expect(loadTopics().topics).toHaveLength(1);
    });
    expect(loadTopics().topics[0].rating).toBeUndefined();
  });

  it('rejects an empty title', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    expect(await screen.findByText('Title is required')).toBeInTheDocument();
    expect(loadTopics().topics).toHaveLength(0);
  });

  it('rejects a title over 200 characters', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.type(screen.getByLabelText('Title'), 'a'.repeat(201));
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    expect(await screen.findByText('Title must be 200 characters or less')).toBeInTheDocument();
    expect(loadTopics().topics).toHaveLength(0);
  });

  it('shows a storage error when quota is exceeded', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    const user = userEvent.setup();
    renderTopicForm();

    await user.type(screen.getByLabelText('Title'), 'New topic');
    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    expect(await screen.findByText(/Storage quota exceeded/i)).toBeInTheDocument();
    expect(loadTopics().topics).toHaveLength(0);
  });
});
