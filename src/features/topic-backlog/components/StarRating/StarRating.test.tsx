import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StarRating } from './StarRating';

describe('StarRating', () => {
  it('renders five star buttons with an accessible group name', () => {
    render(<StarRating value={undefined} onChange={vi.fn()} label="Topic rating" />);

    expect(screen.getByRole('group', { name: 'Topic rating' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('shows filled stars for the current rating', () => {
    render(<StarRating value={3} onChange={vi.fn()} />);

    const stars = screen.getAllByRole('button');
    expect(stars[0]).toHaveTextContent('★');
    expect(stars[2]).toHaveTextContent('★');
    expect(stars[3]).toHaveTextContent('☆');
  });

  it('calls onChange with the selected rating', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<StarRating value={undefined} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: '4 stars' }));

    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('clears the rating when the same star is clicked again', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<StarRating value={3} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: '3 stars' }));

    expect(onChange).toHaveBeenCalledWith(undefined);
  });

  it('updates via keyboard activation', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<StarRating value={undefined} onChange={onChange} />);
    const secondStar = screen.getByRole('button', { name: '2 stars' });
    secondStar.focus();
    await user.keyboard('{Enter}');

    expect(onChange).toHaveBeenCalledWith(2);
  });
});
