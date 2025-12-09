import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import LandingPage from './LandingPage.jsx';
import Listing from './Listing.jsx';
import { registerServiceWorker, setupInstallPrompt } from './pwa-utils.js';

// Register service worker for PWA capabilities
registerServiceWorker();

// Setup PWA install prompt
setupInstallPrompt();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/listing" element={<Listing />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
