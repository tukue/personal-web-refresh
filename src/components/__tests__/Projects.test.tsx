import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Projects from '../Projects';

describe('Projects Android testing link', () => {
  it('links to public Android test release rather than the private source or a web demo', () => {
    render(<Projects />);
    const card = within(screen.getByRole('article', { name: 'Tigrigna & Amharic Language Learning' }));
    expect(card.getByRole('heading', { name: 'Tigrigna & Amharic Language Learning' })).toBeTruthy();
    expect(card.getByText('Android test app')).toBeTruthy();
    const apk = card.getByRole('link', { name: 'Download Android APK' });
    expect(apk.getAttribute('href')).toBe('/downloads/Tigrigna-0.1.11-preview.apk');
    expect(apk.getAttribute('download')).toBe('Tigrigna-0.1.11-preview.apk');
    expect(card.getByRole('link', { name: 'Install help' }).getAttribute('href')).toBe('/download');
    const link = card.getByRole('link', {
      name: 'View Android test release for Tigrigna & Amharic Language Learning',
    });
    expect(link.getAttribute('href')).toBe('https://github.com/tukue/personal-web-refresh/releases/tag/language-app-android-test');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    // The test app is not a web demo or a link into its private source repository.
    expect(card.queryByRole('link', { name: 'Live Demo' })).toBeNull();
    expect(card.queryByRole('link', { name: 'View Code' })).toBeNull();
    expect(card.queryByRole('link', { name: 'Live demo for Tigrigna & Amharic Language Learning' })).toBeNull();
    expect(card.queryByRole('link', { name: 'GitHub repository for Tigrigna & Amharic Language Learning' })).toBeNull();
  });

  it('keeps release links, APKs and install help scoped to their own project', () => {
    render(<Projects projects={[
      { title: 'Release only', description: 'First app', tags: [], androidReleasesUrl: '/releases' },
      { title: 'Direct download', description: 'Second app', tags: [], apkDownloadPath: '/files/Other.apk' },
    ]} />);

    const release = within(screen.getByRole('article', { name: 'Release only' }));
    expect(release.getByRole('link').getAttribute('href')).toBe('/releases');
    expect(release.queryByRole('link', { name: 'Download Android APK' })).toBeNull();
    expect(release.queryByRole('link', { name: 'Install help' })).toBeNull();

    const direct = within(screen.getByRole('article', { name: 'Direct download' }));
    const apk = direct.getByRole('link', { name: 'Download Android APK' });
    expect(apk.getAttribute('href')).toBe('/files/Other.apk');
    expect(apk.getAttribute('download')).toBe('Other.apk');
    expect(direct.queryByRole('link', { name: 'Install help' })).toBeNull();
  });

  it('preserves the existing live project and code links', () => {
    render(<Projects />);
    expect(screen.getByRole('link', { name: 'Live demo for Real-Time Mobility — Stockholm Public Transport' }).getAttribute('href'))
      .toBe('https://realtime-mobility-planer.onrender.com/');
    expect(screen.getByRole('link', { name: 'GitHub repository for Real-Time Mobility — Stockholm Public Transport' }).getAttribute('href'))
      .toBe('https://github.com/tukue/realtime-mobility');
  });
});
