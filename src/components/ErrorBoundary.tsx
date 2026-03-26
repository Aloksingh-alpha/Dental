import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<any, any> {
  constructor(props: Props) {
    super(props);
    (this as any).state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if ((this as any).state.hasError) {
      return (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-12 text-center bg-surface-container-low rounded-[3rem] border border-outline-variant/30">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6 font-bold text-4xl">!</div>
          <h2 className="text-2xl font-bold text-on-surface mb-4">Something went wrong.</h2>
          <p className="text-on-surface-variant font-medium mb-8 max-w-md">
            We encountered an error while loading this section. Please try refreshing the page.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg clinical-shadow hover:bg-primary-container transition-all"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
