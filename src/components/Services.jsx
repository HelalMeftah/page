import React, { useState } from 'react';
import { activities } from '../data/activities';
import { translations } from '../data/translations';
import './Services.css';

const Services = ({ lang }) => {
    const [activeCategory, setActiveCategory] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const t = translations[lang];

    const getCategoryName = (cat) => {
        if (lang === 'en') return cat.categoryEn;
        if (lang === 'tr') return cat.categoryTr;
        return cat.category;
    };

    const filteredActivities = activities.map((cat, index) => {
        const matches = cat.items.filter(item => {
            const itemText = item[lang] || item.ar;
            return itemText.toLowerCase().includes(searchTerm.toLowerCase());
        });
        return { ...cat, items: matches, originalIndex: index };
    }).filter(cat => cat.items.length > 0);

    return (
        <section id="services" className="section services" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container">
                <div className="section-title">
                    <h2>{t.services}</h2>
                </div>

                <div className="services-controls">
                    <input
                        type="text"
                        placeholder={t.search}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                {!searchTerm && (
                    <div className="categories-tabs">
                        {activities.map((cat, index) => (
                            <button
                                key={index}
                                className={`tab-btn ${activeCategory === index ? 'active' : ''}`}
                                onClick={() => setActiveCategory(index)}
                            >
                                {getCategoryName(cat)}
                            </button>
                        ))}
                    </div>
                )}

                <div className="services-grid">
                    {searchTerm ? (
                        filteredActivities.map((cat, idx) => (
                            <div key={idx} className="service-category-card">
                                <h3>{getCategoryName(cat)}</h3>
                                <ul className="service-list">
                                    {cat.items.map((item, i) => (
                                        <li key={i}>{item[lang] || item.ar}</li>
                                    ))}
                                </ul>
                            </div>
                        ))
                    ) : (
                        <div className="service-category-card active-tab-content fade-in">
                            <h3>{getCategoryName(activities[activeCategory])}</h3>
                            <ul className="service-list">
                                {activities[activeCategory].items.map((item, i) => (
                                    <li key={i}>{item[lang] || item.ar}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Services;
