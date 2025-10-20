import { QueryClient } from '@tanstack/react-query';

const TEN_MIN_MS = 10 * 60 * 1000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: TEN_MIN_MS,
      gcTime: 60 * 60 * 1000,
      retry: 2,
    },
  },
});


