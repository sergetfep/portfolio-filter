import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './components/Portfolio';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
);
