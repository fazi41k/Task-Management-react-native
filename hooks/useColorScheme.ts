import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * Returns the current colour scheme ('light' | 'dark' | null).
 * Thin wrapper so the hook can be swapped or mocked in one place.
 */
export function useColorScheme() {
  return useRNColorScheme();
}
