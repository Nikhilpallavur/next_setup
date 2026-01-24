"use client";

import { ReactNode, useState } from "react";
import { QueryClientProvider, QueryErrorResetBoundary } from "@tanstack/react-query";
import { queryClient as baseClient } from "@/lib/queryClient";
import { AppErrorBoundary } from "@/components/system/AppErrorBoundary";
import { ReduxProvider } from "@/store/ReduxProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => baseClient);

  return (
    <ReduxProvider>
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <AppErrorBoundary onReset={reset}>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </AppErrorBoundary>
      )}
    </QueryErrorResetBoundary>
    </ReduxProvider>
  );
}
