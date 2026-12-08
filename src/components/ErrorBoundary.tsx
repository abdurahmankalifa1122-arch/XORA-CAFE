import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('XORA CAFE render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#FFF8F1] dark:bg-[#111111] text-[#111111] dark:text-white flex items-center justify-center p-6">
          <div className="max-w-sm w-full rounded-3xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 p-6 text-center space-y-4">
            <h1 className="text-lg font-extrabold tracking-tight">
              XORA <span className="text-[#FF6B00]">CAFE</span>
            </h1>
            <p className="text-sm text-[#555555] dark:text-[#CCCCCC]">
              Something went wrong while loading the menu.
            </p>
            {this.state.message && (
              <p className="text-xs text-[#888888] break-words">{this.state.message}</p>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full h-11 rounded-xl bg-[#FF6B00] text-white text-xs font-bold"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
