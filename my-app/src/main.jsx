import React from 'react';
import ReactDOM from 'react-dom/client';
import App from "./App"
import './index.css';
import { ToastProviderWrapper } from './ui/toast';

ReactDOM.createRoot(document.getElementById('root')).render(
  <ToastProviderWrapper>
  <App/>
  </ToastProviderWrapper>
);
