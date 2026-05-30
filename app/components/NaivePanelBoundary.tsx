"use client";

import { Component, type ReactNode } from "react";

type NaivePanelBoundaryProps = {
  children: ReactNode;
  resetKey: number;
};

type NaivePanelBoundaryState = {
  hasError: boolean;
};

export class NaivePanelBoundary extends Component<
  NaivePanelBoundaryProps,
  NaivePanelBoundaryState
> {
  state: NaivePanelBoundaryState = { hasError: false };

  static getDerivedStateFromError(): NaivePanelBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: NaivePanelBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed border-red-900/50 bg-red-950/20">
          <p className="font-mono text-sm text-red-500/70">
            Component tree unmounted — JSON.parse() threw
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
