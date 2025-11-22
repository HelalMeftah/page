import React from 'react';
import { translations } from '../data/translations';
import './Hero.css';

const Hero = ({ lang }) => {
    const t = translations[lang];

    return (
        <section id="hero" className="hero" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container hero-container">
                <div className="hero-content-text fade-in">
                    <h1>{t.heroTitle}</h1>
                    <p>{t.heroSubtitle}</p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">{t.contactUs}</a>
                        <a href="#services" className="btn btn-outline">{t.services}</a>
                    </div>
                </div>
                <div className="hero-image fade-in-delayed">
                    <img src="/hero-image.png" alt="Ajyad Al-Rawahl" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
