import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { CatalogError, type CatalogService } from '../src/api/catalog';
import { HomeScreen } from '../src/screens/HomeScreen';
import { Providers, fakeNavigation, instantCatalog, resetMyListStore } from './testUtils';

const renderHome = (catalog?: CatalogService) => {
  const navigation = fakeNavigation();
  const utils = render(
    <Providers {...(catalog ? { catalog } : {})}>
      <HomeScreen navigation={navigation} route={{ key: 'home', name: 'Home' } as any} />
    </Providers>,
  );
  return { ...utils, navigation };
};

describe('HomeScreen', () => {
  beforeEach(() => {
    resetMyListStore();
  });

  it('shows a skeleton while the catalog loads, then the three rails', async () => {
    const { getByTestId, findByText, queryByTestId } = renderHome();

    expect(getByTestId('home-skeleton')).toBeTruthy();

    await findByText('Marvel Movies');
    await findByText('James Bond Movies');
    await findByText('Harry Potter Movies');
    expect(queryByTestId('home-skeleton')).toBeNull();
  });

  it('renders a hero for the first movie once loaded', async () => {
    const { findByTestId, findAllByText } = renderHome();

    await findByTestId('home-hero');
    // Hero + card title both show the first movie.
    expect((await findAllByText('Iron Man')).length).toBeGreaterThanOrEqual(1);
  });

  it('navigates to details when a poster is selected', async () => {
    const { findByTestId, navigation } = renderHome();

    fireEvent.press(await findByTestId('movie-card-skyfall'));

    expect(navigation.navigate).toHaveBeenCalledWith('Details', { movieId: 'skyfall' });
  });

  it('navigates to My List from the header', async () => {
    const { findByTestId, navigation } = renderHome();

    fireEvent.press(await findByTestId('open-my-list'));

    expect(navigation.navigate).toHaveBeenCalledWith('MyList');
  });

  it('shows the error experience and recovers via retry', async () => {
    const healthy = instantCatalog();
    let failNext = true;
    const flaky: CatalogService = {
      fetchRails: jest.fn(() => {
        if (failNext) {
          failNext = false;
          return Promise.reject(new CatalogError());
        }
        return healthy.fetchRails();
      }),
      fetchMovie: healthy.fetchMovie,
    };

    const { findByTestId, findByText } = renderHome(flaky);

    const retry = await findByTestId('retry-button');
    fireEvent.press(retry);

    await findByText('Marvel Movies');
    expect(flaky.fetchRails).toHaveBeenCalledTimes(2);
  });
});
