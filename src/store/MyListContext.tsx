import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type { Movie } from '../api/types';

export const MY_LIST_STORAGE_KEY = '@streamshelf/my-list/v1';

interface MyListContextValue {
  /** Saved movies, most recently added first. */
  items: Movie[];
  /** False until AsyncStorage has been read on startup. */
  isHydrated: boolean;
  isSaved: (movieId: string) => boolean;
  toggle: (movie: Movie) => void;
  remove: (movieId: string) => void;
}

const MyListContext = createContext<MyListContextValue | undefined>(undefined);

export function MyListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Movie[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(MY_LIST_STORAGE_KEY);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
      } catch {
        // A corrupt list should never block the app; start fresh instead.
      } finally {
        if (!cancelled) {
          hydratedRef.current = true;
          setIsHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Persist only after hydration so the initial empty state can never
    // clobber a previously saved list.
    if (!hydratedRef.current) return;
    AsyncStorage.setItem(MY_LIST_STORAGE_KEY, JSON.stringify(items)).catch(() => {
      // Persistence is best-effort; the in-memory list stays authoritative.
    });
  }, [items, isHydrated]);

  const isSaved = useCallback(
    (movieId: string) => items.some((item) => item.id === movieId),
    [items],
  );

  const toggle = useCallback((movie: Movie) => {
    setItems((current) =>
      current.some((item) => item.id === movie.id)
        ? current.filter((item) => item.id !== movie.id)
        : [movie, ...current],
    );
  }, []);

  const remove = useCallback((movieId: string) => {
    setItems((current) => current.filter((item) => item.id !== movieId));
  }, []);

  const value = useMemo(
    () => ({ items, isHydrated, isSaved, toggle, remove }),
    [items, isHydrated, isSaved, toggle, remove],
  );

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>;
}

export function useMyList(): MyListContextValue {
  const context = useContext(MyListContext);
  if (!context) {
    throw new Error('useMyList must be used within a MyListProvider');
  }
  return context;
}
