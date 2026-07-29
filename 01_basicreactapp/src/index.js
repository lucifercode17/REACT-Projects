import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Component from './component';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <>
    <App />
    <Component/>
    </>

  </React.StrictMode>
);

