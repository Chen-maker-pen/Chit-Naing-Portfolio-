import { Component, type ReactNode } from "react";

/** Reports when the 3D scene cannot be drawn, so the page can carry on without it. */
export class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }> {
  declare props: { onError: () => void; children: ReactNode };
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
