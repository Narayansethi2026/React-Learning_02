import React from 'react';

function Home({ isLoggedIn, setPage }) {
  return (
    <section className="home-section">
      <div className="badge">
        {isLoggedIn ? '✓ Authenticated as Admin' : '⚡ Modern React Web App'}
      </div>

      <h1 className="hero-title">
        {isLoggedIn ? (
          <>
            Welcome Back, <span>Admin!</span>
          </>
        ) : (
          <>
            Design & Build <span>Next-Gen</span> Web Experiences
          </>
        )}
      </h1>

      <p className="hero-desc">
        {isLoggedIn
          ? 'Aap successfully login ho chuke hain. Ab aap is workspace ke sabhi admin features aur modules ko manage kar sakte hain.'
          : 'Clean React component architecture, smooth CSS animations aur interactive form validation ke sath banaya gaya modern web portal.'}
      </p>

      {!isLoggedIn && (
        <button className="accent-btn" onClick={() => setPage('login')}>
          Access Portal →
        </button>
      )}

      <div className="cards-grid">
        <div className="feature-card">
          <span className="card-tag">01 / STATE</span>
          <h3>Instant Navigation</h3>
          <p>React useState ki madad se bina page reload hue fast view switching.</p>
        </div>

        <div className="feature-card">
          <span className="card-tag">02 / AUTH</span>
          <h3>Smart Form Handling</h3>
          <p>Controlled inputs aur real-time credential check ke sath secure login flow.</p>
        </div>

        <div className="feature-card">
          <span className="card-tag">03 / UI</span>
          <h3>Smooth Motion</h3>
          <p>High-contrast palette aur subtle animations jo user experience ko clean banate hain.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;