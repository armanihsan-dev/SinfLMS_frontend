import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { GoogleProvider } from './providers/GoogleProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleProvider>
      <App />
    </GoogleProvider>
  </StrictMode>
);
