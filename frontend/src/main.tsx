import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './reducer/store';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter> {/* UNIQUEMENT ICI */}
          <App /> {/* App contient Routes, mais pas de BrowserRouter */}
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);