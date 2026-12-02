import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Example } from '@/pages/index';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Example />
  </StrictMode>,
);
