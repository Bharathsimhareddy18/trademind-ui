'use client'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="/" className="navbar-logo">Trade<span>Mind</span></a>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="navbar-links">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/bharath-simha-reddy-bhureddy-b988092b0/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-link-linkedin"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>LinkedIn</span>
            </a>

            {/* X / Twitter */}
            <a
              href="https://x.com/ai_bharath"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-link-x"
              title="X (Twitter)"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>X</span>
            </a>

            {/* Portfolio */}
            <a
              href="https://your-portfolio-link.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-link-portfolio"
              title="Portfolio"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <span>Portfolio</span>
            </a>
          </div>

          <div className="live-badge" style={{ marginLeft: 8 }}>
            <span className="live-dot" />
            PAPER TRADING
          </div>
        </div>
      </div>
    </nav>
  )
}