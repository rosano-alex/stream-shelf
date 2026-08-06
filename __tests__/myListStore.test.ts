import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, waitFor } from '@testing-library/react-native';

import { RAILS } from '../src/api/fixtures';
import { MY_LIST_STORAGE_KEY, createMyListStore } from '../src/store/myListStore';

const ironMan = RAILS[0].movies[0];
const skyfall = RAILS[1].movies.find((movie) => movie.id === 'skyfall')!;

describe('My List store (Zustand + persist)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('stays unhydrated until rehydrate is explicitly triggered', async () => {
    const store = createMyListStore();
    expect(store.getState().isHydrated).toBe(false);

    await act(() => store.persist.rehydrate());

    await waitFor(() => expect(store.getState().isHydrated).toBe(true));
    expect(store.getState().items).toEqual([]);
  });

  it('adds and removes movies with toggle, most recently added first', () => {
    const store = createMyListStore();

    act(() => store.getState().toggle(ironMan));
    expect(store.getState().isSaved(ironMan.id)).toBe(true);

    act(() => store.getState().toggle(skyfall));
    expect(store.getState().items.map((movie) => movie.id)).toEqual([skyfall.id, ironMan.id]);

    act(() => store.getState().toggle(ironMan));
    expect(store.getState().isSaved(ironMan.id)).toBe(false);
    expect(store.getState().items).toHaveLength(1);
  });

  it('persists the list and restores it in a fresh store instance (simulated restart)', async () => {
    const before = createMyListStore();
    act(() => before.getState().toggle(skyfall));

    await waitFor(async () => {
      const raw = await AsyncStorage.getItem(MY_LIST_STORAGE_KEY);
      expect(raw).toContain('skyfall');
    });

    // A fresh store instance, exactly as a new app launch would create,
    // reading from the same persisted storage key.
    const restarted = createMyListStore();
    await act(() => restarted.persist.rehydrate());

    await waitFor(() => expect(restarted.getState().isHydrated).toBe(true));
    expect(restarted.getState().items.map((movie) => movie.id)).toEqual(['skyfall']);
  });

  it('survives corrupt storage by starting fresh', async () => {
    await AsyncStorage.setItem(MY_LIST_STORAGE_KEY, '{not valid json');

    const store = createMyListStore();
    await act(() => store.persist.rehydrate());

    await waitFor(() => expect(store.getState().isHydrated).toBe(true));
    expect(store.getState().items).toEqual([]);
  });

  it('restores a previously saved list on rehydrate', async () => {
    await AsyncStorage.setItem(
      MY_LIST_STORAGE_KEY,
      JSON.stringify({ state: { items: [ironMan] }, version: 0 }),
    );

    const store = createMyListStore();
    await act(() => store.persist.rehydrate());

    await waitFor(() => expect(store.getState().isHydrated).toBe(true));
    expect(store.getState().items.map((movie) => movie.id)).toEqual([ironMan.id]);
  });
});
