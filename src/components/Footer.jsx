import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ContentContext, resolveMediaURL, renderText } from '../context/ContentContext';

const Footer = () => {
    const { content, trackWhatsAppClick } = useContext(ContentContext);
    const [destOpen, setDestOpen] = useState(false);

    // Provide robust fallbacks 
    const f = content?.footer || {};
    const logoText = f.logoText || 'PARINAY';
    const logoSub = f.logoSub || 'WEDDINGS';
    const logoImage = f.logoImage || '';
    const logoWidth = f.logoWidth || '80px';
    const logoHeight = f.logoHeight || 'auto';
    const tagline = f.tagline || 'Bespoke destination wedding planners based in Kerala, India. Planning meaningful celebrations for over 8 years.';
    const instagramUrl = f.instagramUrl || 'https://www.instagram.com/parinayweddings?igsh=MXZrdTI3NDdlMm8yeA==';
    const facebookUrl = f.facebookUrl || 'https://www.facebook.com/share/1Cj2QJcddt/';
    const pinterestUrl = f.pinterestUrl || 'https://pin.it/7xoYEM4jY';
    const youtubeUrl = f.youtubeUrl || 'https://youtube.com/@parinayweddingseventsiq5626?si=EsQeDR9NDMoSQKqD';
    const email = f.email || 'info.parinayweddings@gmail.com';
    const phones = String(f.phone || '+91 9447708597')
        .split(/\r?\n|\\n/).map((n) => n.trim()).filter(Boolean)
        .map((n) => (n.startsWith('+') ? n : `+91 ${n}`));
    const address = 'Kerala, India';
    const whatsappNumber = f.whatsappNumber ? (String(f.whatsappNumber).startsWith('+') ? f.whatsappNumber : `+91 ${f.whatsappNumber}`) : '+91 9645745111';
    const whatsappNumberDigits = String(whatsappNumber).replace(/\D/g, '');
    const whatsappNumberClean =
        whatsappNumberDigits.length === 10 ? `91${whatsappNumberDigits}` : whatsappNumberDigits;
    const whatsappMessage = encodeURIComponent("I'm interested in wedding consultation");
    const whatsappHref = `https://api.whatsapp.com/send?phone=${whatsappNumberClean}&text=${whatsappMessage}`;
    const ctaTagline = f.ctaTagline || "Let's Start Your Journey";
    const ctaBtnText = f.ctaBtnText || "Book a Consultation";
    const ctaBtnUrl = f.ctaBtnUrl || "/contact";
    const copyrightName = f.copyrightName || "Parinay Weddings";

    // Header fallbacks for footer links
    const h = content?.header || {};
    const nav1Label = h.nav1Label || 'Home';
    const nav1Url = h.nav1Url || '/';
    const nav2Label = h.nav2Label || 'Our Story';
    const nav2Url = h.nav2Url || '/about';
    const nav3Label = h.nav3Label || 'Services';
    const nav3Url = h.nav3Url || '/services';
    const nav4Sub1Label = h.nav4Sub1Label || 'Destination Weddings';
    const nav4Sub1Url = h.nav4Sub1Url || '/destination-weddings';
    const nav4Sub2Label = h.nav4Sub2Label || 'Themed Weddings';
    const nav4Sub2Url = h.nav4Sub2Url || '/themed-weddings';
    const nav4Sub3Label = h.nav4Sub3Label || 'Traditional Weddings';
    const nav4Sub3Url = h.nav4Sub3Url || '/traditional-weddings';
    const nav4Label = h.nav4Label || 'Our Portfolio';
    const nav4Url = h.nav4Url || '/our-portfolio';
    const nav6Label = h.nav6Label || 'Contact Us';
    const nav6Url = h.nav6Url || '/contact';
    const nav5Label = h.nav5Label || 'Journals';
    const nav5Url = h.nav5Url || '/journals';

    return (
        <>
            <footer className="main-footer">
                <div className="container footer-grid">
                    <div className="footer-info">
                        <Link to="/" className="footer-logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '15px' }}>
                            {logoImage && (
                                <img
                                    src={resolveMediaURL(logoImage)}
                                    alt={logoText}
                                    style={{
                                        width: logoWidth,
                                        height: logoHeight,
                                        objectFit: 'contain',
                                        display: 'block'
                                    }}
                                />
                            )}
                            <div style={{ display: 'flex', alignItems: 'baseline' }}>
                                {logoText}&nbsp;<span>{logoSub}</span>
                            </div>
                        </Link>
                        <p>{renderText(tagline)}</p>
                        <div className="social-icons">
                            <a href={instagramUrl} target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
                            <a href={facebookUrl} target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
                            <a href={pinterestUrl} target="_blank" rel="noreferrer"><i className="fab fa-pinterest-p"></i></a>
                            <a href={youtubeUrl} target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i></a>
                        </div>

                    </div>
                    <div className="footer-links">
                        <h4>{f.quickLinksTitle || 'Quick Links'}</h4>
                        <ul>
                            <li><Link to={nav1Url}>{nav1Label}</Link></li>
                            <li><Link to={nav2Url}>{nav2Label}</Link></li>
                            <li><Link to={nav3Url}>{nav3Label}</Link></li>
                            <li><Link to={nav4Url}>{nav4Label}</Link></li>
                            <li className="footer-dropdown">
                                <div className="footer-dropdown__row">
                                    <Link to={nav4Sub1Url}>{nav4Sub1Label}</Link>
                                    <button
                                        type="button"
                                        className={`footer-dropdown__toggle ${destOpen ? 'open' : ''}`}
                                        aria-label="Show Themed and Traditional weddings"
                                        aria-expanded={destOpen}
                                        onClick={() => setDestOpen((o) => !o)}
                                    >
                                        <i className="fas fa-chevron-down"></i>
                                    </button>
                                </div>
                                {destOpen && (
                                    <ul className="footer-sub-menu">
                                        <li><Link to={nav4Sub2Url}>{nav4Sub2Label}</Link></li>
                                        <li><Link to={nav4Sub3Url}>{nav4Sub3Label}</Link></li>
                                    </ul>
                                )}
                            </li>
                            <li><Link to={nav5Url}>{nav5Label}</Link></li>
                            <li><Link to={nav6Url}>{nav6Label}</Link></li>
                        </ul>
                    </div>
                    <div className="footer-contact">
                        <h4>{f.connectTitle || 'Connect With Us'}</h4>
                        <p><i className="fas fa-envelope"></i> {email}</p>
                        {phones.map((n) => (
                            <p key={n}><i className="fas fa-phone-alt"></i> <a href={`tel:${n.replace(/[^+\d]/g, '')}`} style={{ color: 'inherit', textDecoration: 'none' }}>{n}</a></p>
                        ))}
                        {!phones.some((n) => n.replace(/\D/g, '').endsWith(whatsappNumberClean.slice(-10))) && (
                            <p><i className="fab fa-whatsapp"></i> {whatsappNumber} (WhatsApp)</p>
                        )}
                        <p><i className="fas fa-map-marker-alt"></i> {renderText(address)}</p>

                        <div className="footer-cta" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', fontStyle: 'italic', marginBottom: '22px', opacity: '1', color: 'var(--secondary-color)' }}>{renderText(ctaTagline)}</p>
                            <Link to={ctaBtnUrl} className="pw-btn pw-btn--gold" style={{ padding: '12px 28px', fontSize: '0.78rem' }}>{ctaBtnText}</Link>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom container">
                    <p>&copy; {new Date().getFullYear()} {copyrightName}. All Rights Reserved.</p>
                </div>
            </footer>

            {/* WhatsApp Floating Button */}
            <a href={whatsappHref} className="whatsapp-btn"
                target="_blank" rel="noreferrer" onClick={trackWhatsAppClick}>
                <i className="fab fa-whatsapp"></i>
                <span>{content?.contact?.whatsappText || 'Chat with us'}</span>
            </a>
        </>
    );
};

export default Footer;