import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopicProvider } from '../../context/TopicProvider';
import { clearTopics, loadTopics } from '../../storage/topicStorage';
import { TopicForm } from './TopicForm';

function renderTopicForm() {
  return render(
    <TopicProvider>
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
      expect(loadTopics()).toHaveLength(1);
    });
    expect(loadTopics()[0]).toMatchObject({
      title: 'New topic',
      description: 'Some details',
    });
    expect(screen.getByLabelText('Title')).toHaveValue('');
  });

  it('rejects an empty title', async () => {
    const user = userEvent.setup();
    renderTopicForm();

    await user.click(screen.getByRole('button', { name: 'Add topic' }));

    expect(await screen.findByText('Title is required')).toBeInTheDocument();
    expect(loadTopics()).toHaveLength(0);
  });
});
