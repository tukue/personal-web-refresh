import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer social links', () => {
  it('shows only the GitHub and LinkedIn profiles', () => {
    render(<Footer />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Github' })).toHaveAttribute('href', 'https://github.com/tukue');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/tukuegebremariam/');
    expect(screen.queryByRole('link', { name: /twitter/i })).not.toBeInTheDocument();
  });
});
