import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StarRating } from '../components/StarRating';

describe('StarRating', () => {
  it('renders rating value and count', () => {
    render(<StarRating rating={4.3} ratingCount={18} />);
    expect(screen.getByText('4.3 (18)')).toBeInTheDocument();
  });

  it('calls onRate when a star is clicked', () => {
    const onRate = vi.fn();
    render(<StarRating rating={0} onRate={onRate} label="Rate this product" />);

    fireEvent.click(screen.getByLabelText('Rate 4 stars'));

    expect(onRate).toHaveBeenCalledWith(4);
  });
});
