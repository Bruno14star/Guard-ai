import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ShieldAlert } from 'lucide-react';
import App from './App.tsx';
import './index.css';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { isFirebaseConfigured } from './firebase.ts';

function MissingFirebaseConfigScreen() {
  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#0C1626] border border-[#FF2D55]/50 rounded-3xl p-6 space-y-4 shadow-2xl text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#FF2D55]/15 text-[#FF2D55] flex items-center justify-center mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold text-white">
          Service Temporarily Unavailable
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Guard AI is currently being configured by the administrator. Please check back shortly.
        </p>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      {isFirebaseConfigured ? <App /> : <MissingFirebaseConfigScreen />}
    </ErrorBoundary>
  </StrictMode>
);
