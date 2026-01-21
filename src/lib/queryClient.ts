import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      /* ---------- Caching ---------- */
      staleTime: 60_000,           // 1 minute
      gcTime: 5 * 60_000,          // 5 minutes

      /* ---------- Refetch behavior ---------- */
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,

      /* ---------- Error handling ---------- */
      throwOnError: true,          // REQUIRED for ErrorBoundary
      retry: (failureCount) => {
        // Retry only once (network/server errors)
        return failureCount < 1;
      },
    },

    mutations: {
      /* ---------- Error handling ---------- */
      throwOnError: true,          //  mutations also go to ErrorBoundary
      retry: false,                //  don’t auto-retry writes
    },
  },
});
