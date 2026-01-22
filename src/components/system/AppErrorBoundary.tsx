"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
type AppErrorBoundaryState= {
  hasError: boolean;
  error?: Error
}
type AppErrorBoundaryProps = {
  onReset?: () => void;
};

export class AppErrorBoundary extends React.Component<
  React.PropsWithChildren<AppErrorBoundaryProps>,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[AppErrorBoundary]", error, info);
  }

  handleReset = () => {
    this.props.onReset?.(); // 🔑 reset React Query
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-bg px-card-x-md text-text">
        <div className="w-full max-w-md space-y-4 text-center">
          <Text variant="heading">Network error</Text>
          <Text variant="body">
            Please check your internet connection.
          </Text>

          <Button onClick={this.handleReset}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }
}
