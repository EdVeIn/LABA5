import React from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './AuthProvider';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider } from './theme/ThemeContext';
import App from './App';
import { store } from './store/store';
import './styles.css';

const root = createRoot(document.getElementById('root'));
root.render(
  <AuthProvider>
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </AuthProvider>
); 

