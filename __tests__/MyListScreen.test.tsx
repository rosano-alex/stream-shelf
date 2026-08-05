import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { RAILS } from '../src/api/fixtures';
import { MY_LIST_STORAGE_KEY } from '../src/store/MyListContext';
import { MyListScreen } from '../src/screens/MyListScreen';
import { Providers, fakeNavigation } from './testUtils';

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
    (AsyncStorage as any).clear();
  });

  it('shows the empty experience with a way back to browsing', async () => {
    const { findByTestId, navigation } = renderMyList();

    await findByTestId('empty-state');
    fireEvent.press(await findByTestId('empty-action-button'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('shows saved titles restored from storage', async () => {
    const saved = [RAILS[2].movies[0], RAILS[1].movies[0]];
    await AsyncStorage.setItem(MY_LIST_STORAGE_KEY, JSON.stringify(saved));

    const { findByTestId, findByText, queryByTestId } = renderMyList();

    await findByTestId('my-list-grid');
    await findByText(saved[0].title);
    await findByText(saved[1].title);
    expect(queryByTestId('empty-state')).toBeNull();
  });

  it('opens details for a saved title', async () => {
    await AsyncStorage.setItem(
      MY_LIST_STORAGE_KEY,
      JSON.stringify([RAILS[0].movies[1]]),
    );

    const { findByTestId, navigation } = renderMyList();
    fireEvent.press(await findByTestId(`movie-card-${RAILS[0].movies[1].id}`));

    expect(navigation.navigate).toHaveBeenCalledWith('Details', {
      movieId: RAILS[0].movies[1].id,
    });
  });
});
