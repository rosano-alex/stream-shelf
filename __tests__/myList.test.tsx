import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import React from 'react';

import { RAILS } from '../src/api/fixtures';
import { MY_LIST_STORAGE_KEY, MyListProvider, useMyList } from '../src/store/MyListContext';

const ironMan = RAILS[0].movies[0];
const skyfall = RAILS[1].movies.find((movie) => movie.id === 'skyfall')!;

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MyListProvider>{children}</MyListProvider>
);

describe('My List store', () => {
  beforeEach(() => {
    (AsyncStorage as any).clear();
  });

  it('hydrates to an empty list on first launch', async () => {
    const { result } = renderHook(() => useMyList(), { wrapper });

    await waitFor(() => expect(result.current.isHydrated).toBe(true));
    expect(result.current.items).toEqual([]);
  });

  it('adds and removes movies with toggle', async () => {
    const { result } = renderHook(() => useMyList(), { wrapper });
    await waitFor(() => expect(result.current.isHydrated).toBe(true));

    act(() => result.current.toggle(ironMan));
    expect(result.current.isSaved(ironMan.id)).toBe(true);

    act(() => result.current.toggle(skyfall));
    // Most recently added comes first.
    expect(result.current.items.map((movie) => movie.id)).toEqual([
      skyfall.id,
      ironMan.id,
    ]);

    act(() => result.current.toggle(ironMan));
    expect(result.current.isSaved(ironMan.id)).toBe(false);
    expect(result.current.items).toHaveLength(1);
  });

  it('persists the list and restores it after an app restart', async () => {
    const first = renderHook(() => useMyList(), { wrapper });
    await waitFor(() => expect(first.result.current.isHydrated).toBe(true));

    act(() => first.result.current.toggle(skyfall));
    await waitFor(async () => {
      expect(await AsyncStorage.getItem(MY_LIST_STORAGE_KEY)).toContain('skyfall');
    });

    // Simulate a restart: a brand-new provider tree hydrating from storage.
    first.unmount();
    const second = renderHook(() => useMyList(), { wrapper });

    await waitFor(() => expect(second.result.current.isHydrated).toBe(true));
    expect(second.result.current.items.map((movie) => movie.id)).toEqual(['skyfall']);
  });

  it('survives corrupt storage by starting fresh', async () => {
    await AsyncStorage.setItem(MY_LIST_STORAGE_KEY, '{not valid json');

    const { result } = renderHook(() => useMyList(), { wrapper });

    await waitFor(() => expect(result.current.isHydrated).toBe(true));
    expect(result.current.items).toEqual([]);
  });

  it('never overwrites a saved list with the pre-hydration empty state', async () => {
    await AsyncStorage.setItem(MY_LIST_STORAGE_KEY, JSON.stringify([ironMan]));

    const { result } = renderHook(() => useMyList(), { wrapper });
    await waitFor(() => expect(result.current.isHydrated).toBe(true));

    expect(result.current.items.map((movie) => movie.id)).toEqual([ironMan.id]);
    expect(await AsyncStorage.getItem(MY_LIST_STORAGE_KEY)).toContain(ironMan.id);
  });
});
