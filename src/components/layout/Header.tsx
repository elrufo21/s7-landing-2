import { useState } from 'react';
import { tekniSiteConfig } from '../../data/landingData';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function Header() {
  const scrollY = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isSticky = scrollY > 80;

  return (
    <header id="home">
      <nav
        className={`navbar mobile-sidenav attr-border navbar-sticky navbar-default validnavs navbar-fixed dark ${
          isSticky ? 'sticked' : 'no-background'
        }`}
      >
        <div className="container-full d-flex justify-content-between align-items-center">
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <i className={`fa ${mobileOpen ? 'fa-times' : 'fa-bars'}`} />
            </button>
            <a className="navbar-brand" href="#home">
              <img src={tekniSiteConfig.logoDark} className="logo" alt={tekniSiteConfig.brandName} />
            </a>
          </div>

          <div className="collapse navbar-collapse show d-none d-lg-block" id="navbar-menu">
            <ul className="nav navbar-nav navbar-right">
              {tekniSiteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <a className="smooth-menu" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {mobileOpen && (
          <div className="tekni-mobile-nav d-lg-none w-100">
            <ul>
              {tekniSiteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
