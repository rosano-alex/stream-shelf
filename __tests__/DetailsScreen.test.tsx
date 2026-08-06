import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';

import { MY_LIST_STORAGE_KEY } from '../src/store/myListStore';
import { DetailsScreen } from '../src/screens/DetailsScreen';
import { Providers, fakeNavigation, resetMyListStore } from './testUtils';

const renderDetails = (movieId: string) => {
  const navigation = fakeNavigation();
  const utils = render(
    <Providers>
      <DetailsScreen
        navigation={navigation}
        route={{ key: 'details', name: 'Details', params: { movieId } } as any}
      />
    </Providers>,
  );
  return { ...utils, navigation };
};

describe('DetailsScreen', () => {
  beforeEach(() => {
    (AsyncStorage as any).clear();
    resetMyListStore();
  });

  it('shows a skeleton, then artwork, description, and metadata', async () => {
    const { getByTestId, findByText, findByTestId } = renderDetails('skyfall');

    expect(getByTestId('details-skeleton')).toBeTruthy();

    await findByText('Skyfall');
    await findByText('2h 23m'); // 143 minutes formatted for humans
    await findByText('PG-13');
    await findByText(/twenty-third in the James Bond series/); // description text
    expect((await findByTestId('details-poster')).props.source.uri).
      toMatch(/^https:\/\//);
  });

  it('adds and removes the movie from My List, persisting each change', async () => {
    const { findByText, getByTestId } = renderDetails('skyfall');

    await findByText('Add to My List');
    fireEvent.press(getByTestId('toggle-my-list'));

    await findByText('Remove from My List');
    await waitFor(async () => {
      expect(await AsyncStorage.getItem(MY_LIST_STORAGE_KEY)).toContain('skyfall');
    });

    fireEvent.press(getByTestId('toggle-my-list'));
    await findByText('Add to My List');
    await waitFor(async () => {
      expect(await AsyncStorage.getItem(MY_LIST_STORAGE_KEY)).not.toContain('skyfall');
    });
  });

  it('opens the fullscreen preview from the Show Movie Preview link', async () => {
    const { findByTestId, navigation } = renderDetails('skyfall');

    fireEvent.press(await findByTestId('show-preview'));

    await waitFor(() =>
      expect(navigation.navigate).toHaveBeenCalledWith('Preview', {
        title: 'Skyfall',
        videoUrl: expect.stringMatching(/^https:\/\/.+\.mp4$/),
      }),
    );
  });

  it('always hands the preview a directly streamable URL for react-native-video', async () => {
    const trailers = {
      resolvePreview: jest.fn().mockResolvedValue({
        source: 'kinocheck',
        videoUrl: 'https://example.com/fallback.mp4',
        youtubeKey: 'VTnDYxwhSaI',
        trailerName: 'Skyfall Trailer (2012)',
      }),
    };
    const navigation = fakeNavigation();
    const { findByTestId } = render(
      <Providers trailers={trailers}>
        <DetailsScreen
          navigation={navigation}
          route={{ key: 'details', name: 'Details', params: { movieId: 'skyfall' } } as any}
        />
      </Providers>,
    );

    fireEvent.press(await findByTestId('show-preview'));

    // Only the streamable videoUrl travels to the player — never a YouTube key.
    await waitFor(() =>
      expect(navigation.navigate).toHaveBeenCalledWith('Preview', {
        title: 'Skyfall',
        videoUrl: 'https://example.com/fallback.mp4',
      }),
    );
    expect(trailers.resolvePreview).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'skyfall', imdbId: 'tt1074638' }),
    );
  });

  it('shows the error experience for an unknown movie', async () => {
    const { findByTestId } = renderDetails('nope');

    expect(await findByTestId('error-state')).toBeTruthy();
  });
});
