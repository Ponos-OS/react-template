import type { ReactNode } from "react";

import { Component } from "react";

import { ServerErrorPage } from "./ServerErrorPage";

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(error);
  }

  render() {
    return this.state.failed ? <ServerErrorPage /> : this.props.children;
  }
}
