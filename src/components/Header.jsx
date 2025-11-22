import React, { useState, useEffect } from 'react';
import { translations } from '../data/translations';
import './Header.css';

const Header = ({ lang, setLang }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const t = translations[lang];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container header-container">
                <div className="logo">
                    <h1>{t.companyName}</h1>
                </div>

                <nav className={`nav ${menuOpen ? 'open' : ''}`}>
                    <ul>
                        <li><a href="#hero" onClick={() => setMenuOpen(false)}>{t.companyName}</a></li>
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>{t.aboutUs}</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>{t.services}</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>{t.contactUs}</a></li>
                    </ul>
                </nav>

                <div className="lang-switcher">
                    <button className={lang === 'ar' ? 'active' : ''} onClick={() => setLang('ar')}>AR</button>
                    <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
                    <button className={lang === 'tr' ? 'active' : ''} onClick={() => setLang('tr')}>TR</button>
                </div>

                <div className="hamburger" onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
