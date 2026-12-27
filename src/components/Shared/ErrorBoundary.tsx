import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('NEXORA boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center glass-panel rounded-2xl">
            <div className="text-cyan-glow font-mono text-xs uppercase tracking-[0.25em] mb-2">
              Visual Subsystem Fallback
            </div>
            <p className="text-sm text-hologram/70 max-w-md">
              The 3D renderer encountered an unexpected issue on this device. All content, labs, and interactive tools remain accessible.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
