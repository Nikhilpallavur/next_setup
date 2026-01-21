"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ApiError } from "@/lib/api";

type AppErrorBoundaryState = {
  hasError: boolean;
  error?: Error;
};

export class AppErrorBoundary extends React.Component<
  React.PropsWithChildren,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  /* React lifecycle — catch render errors */
  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  /* Side effects (logging, monitoring) */
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // 🔒 Integrate Sentry / Datadog here
    console.error("[AppErrorBoundary]", error, info);
  }

  /* Reset boundary state */
  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const error = this.state.error;

    /* ---------- Error mapping ---------- */
    let title = "Something went wrong";
    let message = "An unexpected error occurred.";

    if (error instanceof ApiError) {
      switch (error.type) {
        case "NETWORK_ERROR":
          title = "Network error";
          message = "Please check your internet connection.";
          break;

        case "AUTH_ERROR":
          title = "Session expired";
          message = "Please login again.";
          break;

        case "SERVER_ERROR":
          title = "Server error";
          message = "We are fixing the issue. Please try again later.";
          break;
      }
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-bg px-card-x-md text-text">
        <div className="w-full max-w-md space-y-4 text-center">
          <Text variant="heading">{title}</Text>
          <Text variant="body">{message}</Text>

          <Button
            variant="primary"
            size="md"
            onClick={this.handleReset}
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }
}
