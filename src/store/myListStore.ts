import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { logger } from '../logging/logger';
import type { MyListState } from './MyListState';

export const MY_LIST_STORAGE_KEY = '@streamshelf/my-list/v1';


//  Builds a "My List" store persisted to AsyncStorage via Zustand's persist middleware


export function createMyListStore() {
  //
  const store = create<MyListState>()(
    persist<MyListState, [], [], Pick<MyListState, 'items'>>(
      (set, get) => ({
        items: [],
        isHydrated: false,
        isSaved: (movieId) => get().items.some((item) => item.id === movieId),
        toggle: (movie) => {
          const removing = get().items.some((item) => item.id === movie.id);
          logger.info(
            'my-list',
            `${removing ? 'Removed' : 'Added'} "${movie.title}" ${removing ? 'from' : 'to'} My List`,
          );
          set((state) => ({
            items: removing
              ? state.items.filter((item) => item.id !== movie.id)
              : [movie, ...state.items],
          }));
        },
        remove: (movieId) =>
          set((state) => ({ items: state.items.filter((item) => item.id !== movieId) })),
      }),
      {
        name: MY_LIST_STORAGE_KEY,
        storage: createJSONStorage(() => AsyncStorage),
        // Only the list itself is durable — isHydrated and the action
        // functions are runtime-only and must never reach storage.
        partialize: (state) => ({ items: state.items }),
        skipHydration: true,
        onRehydrateStorage: () => () => {
          // Runs whether hydration succeeded, found nothing, or the stored
          // JSON was corrupt — the list should never block on a bad read.
          store.setState({ isHydrated: true });
        },
      },
    ),
  );
  return store;
}

/** App-wide instance. */
export const useMyListStore = createMyListStore();
