import React from 'react';
import { translations } from '../data/translations';
import './About.css';

const About = ({ lang }) => {
    const t = translations[lang];

    return (
        <section id="about" className="section about" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container">
                <div className="section-title">
                    <h2>{t.aboutUs}</h2>
                </div>

                <div className="about-content">
                    <div className="about-card">
                        <h3>{t.companyName}</h3>
                        <p>{t.slogan}</p>
                        <div className="manager-info">
                            <div className="info-item">
                                <span className="label">{t.manager}:</span>
                                <span className="value">نجيب عبدالله علي البرح</span>
                            </div>
                            <div className="info-item">
                                <span className="label">{t.location}:</span>
                                <span className="value">{t.address}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
