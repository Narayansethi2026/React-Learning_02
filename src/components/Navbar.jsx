import React from 'react';

function Navbar({ setPage, isLoggedIn, handleLogout }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setPage('home')}>
        Narayan<span>.dev</span>
      </div>

      <div className="nav-links">
        <button className="nav-btn" onClick={() => setPage('home')}>
          Home
        </button>

        {isLoggedIn ? (
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            Logout (Admin)
          </button>
        ) : (
          <button className="accent-btn" onClick={() => setPage('login')}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;