import React from 'react';
import { translations } from '../data/translations';
import './Footer.css';

const Footer = ({ lang }) => {
    const t = translations[lang];

    return (
        <footer className="footer" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h2>{t.companyName}</h2>
                        <p>{t.slogan}</p>
                    </div>
                    <div className="footer-links">
                        <a href="#hero">{t.companyName}</a>
                        <a href="#services">{t.services}</a>
                        <a href="#contact">{t.contactUs}</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>{t.footerText}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
