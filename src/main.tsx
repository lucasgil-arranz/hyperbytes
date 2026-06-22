import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './components/app/App';
import './reset.css';
import './theme.css';
import './tokens.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
