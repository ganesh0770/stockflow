

import React, { useState } from 'react';
import Login_page from './component/Login_page';
import Manager_dashbpard_page from './component/Manager_dashbpard_page';

// const API_URL = 'http://localhost:8001';
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8001";


export default function App() {
  // Keep tracking token state in React memory
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [globalView, setGlobalView] = useState(token ? 'dashboard' : 'login');

  // Control handle that strictly respects the rememberMe checkbox
  const handleLoginSuccess = (newToken, rememberMe) => {
    setToken(newToken);
    if (rememberMe) {
      localStorage.setItem('token', newToken); // Save permanently to browser memory
    } else {
      localStorage.removeItem('token'); // Clear it immediately so refresh prompts login again
    }
    setGlobalView('dashboard');
  };

  const logout = () => {
    setToken('');
    localStorage.removeItem('token');
    setGlobalView('login');
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 antialiased flex">
      {globalView === 'login' ? (
        <Login_page 
          API_URL={API_URL} 
          setToken={handleLoginSuccess} // Pass our robust login handler
          setGlobalView={setGlobalView} 
        />
      ) : (
        <Manager_dashbpard_page 
          API_URL={API_URL} 
          token={token} 
          logout={logout} 
        />
      )}
    </div>
  );
}