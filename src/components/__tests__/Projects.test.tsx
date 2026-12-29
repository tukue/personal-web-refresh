import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Projects from '../Projects';

describe('Projects Android testing link', () => {
  it('links to public Android test releases rather than the private source or a web demo', () => {
    render(<Projects />);
    expect(screen.getByText('Tigrigna & Amharic Language Learning')).toBeInTheDocument();
    expect(screen.getByText('Android test app')).toBeInTheDocument();
    const link = screen.getByRole('link', {
      name: 'View Android test releases for Tigrigna & Amharic Language Learning',
    });
    expect(link).toHaveAttribute('href', 'https://github.com/tukue/language-learning-app-downloads/releases');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    // The test app is not a web demo or a link into its private source repository.
    expect(screen.queryByRole('link', { name: 'Live demo for Tigrigna & Amharic Language Learning' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'GitHub repository for Tigrigna & Amharic Language Learning' })).not.toBeInTheDocument();
  });

  it('preserves the existing live project and code links', () => {
    render(<Projects />);
    expect(screen.getByRole('link', { name: 'Live demo for Real-Time Mobility — Stockholm Public Transport' }))
      .toHaveAttribute('href', 'https://realtime-mobility-planer.onrender.com/');
    expect(screen.getByRole('link', { name: 'GitHub repository for Real-Time Mobility — Stockholm Public Transport' }))
      .toHaveAttribute('href', 'https://github.com/tukue/realtime-mobility');
  });
});
