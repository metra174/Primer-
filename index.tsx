import React from 'react';
import ReactDOM from 'react-dom/client';
// FIX: Use a namespace import for `react-router-dom` to address potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {/* FIX: Use BrowserRouter from the namespace import. */}
    <ReactRouterDOM.BrowserRouter>
      <App />
    </ReactRouterDOM.BrowserRouter>
  </React.StrictMode>
);