import React, { useState } from 'react';
import { useNavigation } from './hooks/useNavigation';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { AdminPage } from './pages/AdminPage';

function App() {
  const { path, navigate } = useNavigation();
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '');

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken('');
    navigate('/admin');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Global Header */}
      <Header path={path} navigate={navigate} />

      {/* Main Content Router */}
      <main style={{ flex: 1, paddingBottom: '48px' }}>
        {path === '/admin' ? (
          <AdminPage token={token} setToken={setToken} onLogout={handleLogout} />
        ) : (
          <LandingPage />
        )}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
