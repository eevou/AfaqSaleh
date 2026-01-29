import React, { useEffect, useRef, useState } from 'react';
import './QuestionsSection.css';

import logoImg from '../assets/images/شهيلا.jpg';

const QuestionsSection: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    } else {
                        setIsVisible(false); // يخفي السكشن لو خرج من الرؤية
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section className="questions-container" ref={sectionRef}>
            <div className="decorative-circle circle-1"></div>
            <div className="decorative-circle circle-2"></div>
            <div className="decorative-dots"></div>

            <div className={`questions-content ${isVisible ? 'animate-in' : ''}`}>
                <div className="questions-text-side">
                    <h2 className="questions-title">هل لديك أي أسئلة ؟</h2>

                    <div className="question-item" style={{ animationDelay: '0.1s' }}>
                        <div className="question-content">
                            <div className="icon-box">
                                <span className="icon-arrow">❯</span>
                            </div>
                            <span className="question-box">أفضل الوجهات العالمية للمستثمرين</span>
                        </div>
                        <div className="question-glow"></div>
                    </div>

                    <div className="question-item active-item" style={{ animationDelay: '0.2s' }}>
                        <div className="question-content">
                            <div className="icon-box active-icon">
                                <span className="icon-check">✓</span>
                            </div>
                            <span className="question-box">ننمو بشكل طبيعي ونعيش بشكل طبيعي</span>
                        </div>
                        <div className="question-glow active-glow"></div>
                    </div>

                    <p className="questions-description" style={{ animationDelay: '0.3s' }}>
                        نحن هنا لمساعدتك دائماً، إذا كان لديك أي استفسار أو تحتاج إلى توضيح،
                        لا تتردد في إرسال سؤالك وسنقوم بالرد عليك في أقرب وقت.
                    </p>

                    <div className="question-item" style={{ animationDelay: '0.4s' }}>
                        <div className="question-content">
                            <div className="icon-box">
                                <span className="icon-arrow">❯</span>
                            </div>
                            <span className="question-box">أفضل منتجات الدواجن والبيض لصحة أفضل لك ولأسرتك</span>
                        </div>
                        <div className="question-glow"></div>
                    </div>
                </div>

                <div className="questions-image-side" style={{ animationDelay: '0.2s' }}>
                    <div className="blue-bg-shape">
                        <div className="shape-decoration"></div>
                    </div>
                    <div className="logo-card">
                        <div className="card-decoration"></div>
                        <img src={logoImg} alt="Shehaila Farms" className="main-logo" />

                        <div className="contact-info">
                            <span className="call-text">Call us anytime</span>
                            <span className="phone-number">666 888 0000</span>
                            <div className="contact-icon">📞</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuestionsSection;
