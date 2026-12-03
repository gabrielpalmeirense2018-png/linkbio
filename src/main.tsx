import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { initTracking } from './lib/analytics';
import Index from './pages/Index';

initTracking();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Index />
  </StrictMode>,
);
