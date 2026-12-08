import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-700">
              Error d’aplicació
            </p>
            <h2 className="mt-2 text-2xl font-display font-bold text-slate-900">
              No s’ha pogut completar l’operació
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              S’ha produït una incidència en carregar o desar les dades. Recarrega la pàgina per continuar.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors"
            >
              Recarregar aplicació
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
