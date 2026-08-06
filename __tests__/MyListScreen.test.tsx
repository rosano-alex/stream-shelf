import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { RAILS } from '../src/api/fixtures';
import { useMyListStore } from '../src/store/myListStore';
import { MyListScreen } from '../src/screens/MyListScreen';
import { Providers, fakeNavigation, resetMyListStore } from './testUtils';

const renderMyList = () => {
  const navigation = fakeNavigation();
  const utils = render(
    <Providers>
      <MyListScreen navigation={navigation} route={{ key: 'ml', name: 'MyList' } as any} />
    </Providers>,
  );
  return { ...utils, navigation };
};

describe('MyListScreen', () => {
  beforeEach(() => {
    resetMyListStore();
  });

  it('shows the empty experience with a way back to browsing', async () => {
    const { findByTestId, navigation } = renderMyList();

    await findByTestId('empty-state');
    fireEvent.press(await findByTestId('empty-action-button'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('shows saved titles restored from storage', async () => {
    const saved = [RAILS[2].movies[0], RAILS[1].movies[0]];
    useMyListStore.setState({ items: saved, isHydrated: true });

    const { findByTestId, findByText, queryByTestId } = renderMyList();

    await findByTestId('my-list-grid');
    await findByText(saved[0].title);
    await findByText(saved[1].title);
    expect(queryByTestId('empty-state')).toBeNull();
  });

  it('opens details for a saved title', async () => {
    useMyListStore.setState({ items: [RAILS[0].movies[1]], isHydrated: true });

    const { findByTestId, navigation } = renderMyList();
    fireEvent.press(await findByTestId(`movie-card-${RAILS[0].movies[1].id}`));

    expect(navigation.navigate).toHaveBeenCalledWith('Details', {
      movieId: RAILS[0].movies[1].id,
    });
  });
});
