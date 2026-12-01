import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@trinity/app-kit-capacitor/styles.css';
import './styles/cert.css';
import { App } from './App.tsx';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
