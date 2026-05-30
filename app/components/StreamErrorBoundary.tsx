"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type StreamErrorBoundaryProps = {
  children: ReactNode;
};

type StreamErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

export class StreamErrorBoundary extends Component<
  StreamErrorBoundaryProps,
  StreamErrorBoundaryState
> {
  state: StreamErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): StreamErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("StreamErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-red-900 bg-red-950/40 p-5">
          <p className="font-mono text-sm text-red-400">
            Stream parse failed — component recovered
          </p>
          {this.state.error && (
            <p className="mt-2 font-mono text-xs text-red-500/80">
              {this.state.error.message}
            </p>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
