import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Footer from './components/Footer';

function App() {
  const [page, setPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage('home');
  };

  return (
    <div className="app-container">
      <Navbar
        setPage={setPage}
        isLoggedIn={isLoggedIn}
        handleLogout={handleLogout}
      />

      <main className="main-content">
        {page === 'home' ? (
          <Home isLoggedIn={isLoggedIn} setPage={setPage} />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;