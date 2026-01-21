"use client";

import { ReactNode, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient as baseClient } from "@/lib/queryClient";
import { AppErrorBoundary } from "@/components/system/AppErrorBoundary";

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => baseClient);

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </AppErrorBoundary>
  );
}
