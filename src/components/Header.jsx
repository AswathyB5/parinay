import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ContentContext, resolveMediaURL } from '../context/ContentContext';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [destOpen, setDestOpen] = useState(false);
    const location = useLocation();
    const { content, API } = useContext(ContentContext);

    // Fall back to defaults if context hasn't loaded yet
    const h = content?.header || {};
    const logoText      = h.logoText      || 'PARINAY';
    const logoImage     = h.logoImage     || '';
    const logoWidth     = h.logoWidth     || '100px';
    const logoHeight    = h.logoHeight    || 'auto';
    const nav1Label     = h.nav1Label     || 'Home';
    const nav1Url       = h.nav1Url       || '/';
    const nav2Label     = h.nav2Label     || 'Our Story';
    const nav2Url       = h.nav2Url       || '/about';
    const nav3Label     = h.nav3Label     || 'Services';
    const nav3Url       = h.nav3Url       || '/services';
    const nav4Label     = h.nav4Label     || 'Our Portfolio';
    const nav4Url       = h.nav4Url       || '/our-portfolio';
    const nav4Sub1Label = h.nav4Sub1Label || 'Destination Weddings';
    const nav4Sub1Url   = h.nav4Sub1Url   || '/destination-weddings';
    const nav4Sub2Label = h.nav4Sub2Label || 'Themed Weddings';
    const nav4Sub2Url   = h.nav4Sub2Url   || '/themed-weddings';
    const nav4Sub3Label = h.nav4Sub3Label || 'Traditional Weddings';
    const nav4Sub3Url   = h.nav4Sub3Url   || '/traditional-weddings';
    const nav5Label     = h.nav5Label     || 'Journals';
    const nav5Url       = h.nav5Url       || '/journals';
    const nav6Label     = h.nav6Label     || 'Contact';
    const nav6Url       = h.nav6Url       || '/contact';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    const isScrolled = scrolled || location.pathname !== '/';

    const norm = (u) => (u || '/').replace(/\/+$/, '') || '/';
    const here = norm(location.pathname);
    const isActive = (url) => here === norm(url);
    const portfolioActive = here.startsWith('/our-portfolio') || here.startsWith('/projects') || here.startsWith('/stories');
    const destActive = isActive(nav4Sub1Url) || isActive(nav4Sub2Url) || isActive(nav4Sub3Url);
    const journalsActive = isActive(nav5Url) || here.startsWith('/journals');
    const cls = (on, extra = '') => `${extra}${on ? (extra ? ' ' : '') + 'active' : ''}`;

    const fullLogoPath = resolveMediaURL(logoImage);

    return (
        <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
            <nav className="container">
                <ul className="nav-links nav-links--left">
                    <li><Link to={nav1Url} className={cls(isActive(nav1Url))}>{nav1Label}</Link></li>
                    <li><Link to={nav2Url} className={cls(isActive(nav2Url))}>{nav2Label}</Link></li>
                    <li><Link to={nav3Url} className={cls(isActive(nav3Url))}>{nav3Label}</Link></li>
                    <li><Link to={nav4Url} className={cls(portfolioActive)}>{nav4Label}</Link></li>
                </ul>

                <div className="logo">
                    <Link to="/">
                        {logoImage ? (
                            <img 
                                src={fullLogoPath} 
                                alt={logoText} 
                                style={{ 
                                    width: logoWidth, 
                                    maxHeight: '90px', 
                                    objectFit: 'contain'
                                }} 
                            />
                        ) : null}
                    </Link>
                </div>

                <ul className="nav-links nav-links--right">
                    <li className="nav-dropdown">
                        <Link to={nav4Sub1Url} className={cls(destActive)}>
                            {nav4Sub1Label} <i className="fas fa-chevron-down" style={{ fontSize: '0.7rem', marginLeft: '5px' }}></i>
                        </Link>
                        <ul className="nav-dropdown-menu">
                            <li><Link to={nav4Sub2Url} className={cls(isActive(nav4Sub2Url))}>{nav4Sub2Label}</Link></li>
                            <li><Link to={nav4Sub3Url} className={cls(isActive(nav4Sub3Url))}>{nav4Sub3Label}</Link></li>
                        </ul>
                    </li>
                    <li><Link to={nav5Url} className={cls(journalsActive)}>{nav5Label}</Link></li>
                    <li><Link to={nav6Url} className={cls(isActive(nav6Url), 'cta-nav')}>{nav6Label}</Link></li>
                </ul>

                {/* Mobile menu */}
                <ul className={`nav-links mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <li><Link to={nav1Url} className={cls(isActive(nav1Url))}>{nav1Label}</Link></li>
                    <li><Link to={nav2Url} className={cls(isActive(nav2Url))}>{nav2Label}</Link></li>
                    <li><Link to={nav3Url} className={cls(isActive(nav3Url))}>{nav3Label}</Link></li>
                    <li><Link to={nav4Url} className={cls(portfolioActive)}>{nav4Label}</Link></li>
                    <li className="mobile-dropdown">
                        <div className="mobile-dropdown__row">
                            <Link to={nav4Sub1Url} className={cls(destActive)}>{nav4Sub1Label}</Link>
                            <button
                                type="button"
                                className={`mobile-dropdown__toggle ${destOpen ? 'open' : ''}`}
                                aria-label="Show Themed and Traditional weddings"
                                aria-expanded={destOpen}
                                onClick={() => setDestOpen((o) => !o)}
                            >
                                <i className="fas fa-chevron-down"></i>
                            </button>
                        </div>
                        {destOpen && (
                            <ul className="mobile-sub-menu">
                                <li><Link to={nav4Sub2Url} className={cls(isActive(nav4Sub2Url))}>{nav4Sub2Label}</Link></li>
                                <li><Link to={nav4Sub3Url} className={cls(isActive(nav4Sub3Url))}>{nav4Sub3Label}</Link></li>
                            </ul>
                        )}
                    </li>
                    <li><Link to={nav5Url} className={cls(journalsActive)}>{nav5Label}</Link></li>
                    <li><Link to={nav6Url} className={cls(isActive(nav6Url))}>{nav6Label}</Link></li>
                </ul>
                <div
                    className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </header>
    );
};

export default Header;