import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Droplets, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FBFE] text-[#082F49] px-4">
          <div className="max-w-md w-full p-8 rounded-2xl bg-white border border-sky-200 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#EFF8FC] border border-sky-100 flex items-center justify-center mx-auto">
              <Droplets className="w-6 h-6 text-[#0284C7]" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-[#082F49]">
              Unable to Load Page
            </h1>
            <p className="mt-2.5 text-sm text-[#33546D] leading-relaxed">
              Something unexpected interrupted the page from rendering. Reload to restore the Clean Water and Sanitation – SDG 6 site.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
