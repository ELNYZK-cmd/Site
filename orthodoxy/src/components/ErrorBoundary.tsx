import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State { error: Error | null }

/** يمنع الشاشة البيضاء: أي خطأ غير متوقع في الواجهة يظهر كرسالة مع زر إعادة التحميل. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ORTHODOXY UI error:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" style={{ maxWidth: 560, margin: '4rem auto', padding: '1.5rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: '1.4rem' }}>حدث خطأ غير متوقع / Something went wrong</h1>
        <p style={{ opacity: 0.8 }}>{this.state.error.message}</p>
        <button type="button" onClick={() => window.location.reload()} style={{ padding: '0.5rem 1.2rem', cursor: 'pointer' }}>
          إعادة التحميل / Reload
        </button>
      </div>
    );
  }
}
