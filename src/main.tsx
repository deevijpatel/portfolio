import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource-variable/tiktok-sans/wght.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/reenie-beanie/latin-400.css';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
