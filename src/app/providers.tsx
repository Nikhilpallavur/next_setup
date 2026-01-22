"use client";

import { ReactNode, useState } from "react";
import { QueryClientProvider, QueryErrorResetBoundary } from "@tanstack/react-query";
import { queryClient as baseClient } from "@/lib/queryClient";
import { AppErrorBoundary } from "@/components/system/AppErrorBoundary";

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => baseClient);

  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <AppErrorBoundary onReset={reset}>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </AppErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
