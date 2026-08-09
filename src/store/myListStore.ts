import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Movie } from '../api/types';
import { logger } from '../logging/logger';

export const MY_LIST_STORAGE_KEY = '@streamshelf/my-list/v1';

interface MyListState {
  /** Saved movies, most recently added first. */
  items: Movie[];
  /** False until AsyncStorage has been read on startup. */
  isHydrated: boolean;
  isSaved: (movieId: string) => boolean;
  toggle: (movie: Movie) => void;
  remove: (movieId: string) => void;
}

/**
 * Builds a "My List" store persisted to AsyncStorage via Zustand's persist
 * middleware. Hydration is `skipHydration`-deferred and triggered explicitly
 * (see AppRoot's startup effect) rather than automatically on creation, so
 * both app startup and tests control exactly when the async read happens.
 *
 * Exported as a factory (matching `createCatalogService`/`createHttpCatalogService`
 * elsewhere in the app) so tests can build a second, independent instance
 * that reads the same storage key — the faithful way to simulate an app
 * restart, since resetting the live singleton's state would itself write
 * through the very persistence it's trying to verify.
 */
export function createMyListStore() {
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
