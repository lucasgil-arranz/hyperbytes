import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TopicFilter } from './TopicFilter';

describe('TopicFilter', () => {
  it('renders a visible label and input', () => {
    render(<TopicFilter value="" onChange={vi.fn()} />);

    expect(screen.getByLabelText('Filter topics')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Filter topics…')).toBeInTheDocument();
  });

  it('calls onChange when the user types', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<TopicFilter value="" onChange={onChange} />);
    await user.type(screen.getByLabelText('Filter topics'), 'api');

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith('i');
  });
});
