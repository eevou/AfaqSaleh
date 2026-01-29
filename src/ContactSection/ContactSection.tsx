import React, { useEffect, useRef } from 'react';
import './ContactSection.css';
import mapImg from '../../src/assets/images/map.png';

const ContactSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    sectionRef.current?.classList.add('animate-in');
                } else {
                    sectionRef.current?.classList.remove('animate-in');
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="contact-section" ref={sectionRef}>
            <div className="contact-container">

                {/* Map Side */}
                <div className="map-side">
                    <img src={mapImg} alt="موقعنا" className="static-map-img" />
                </div>

                {/* Form Side */}
                <div className="form-side">
                    <div className="form-content">
                        <span className="contact-sub">تواصل معنا</span>
                        <h2 className="form-title">أرسل لنا رسالة</h2>

                        <form className="actual-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="input-row">
                                <input type="text" placeholder="الاسم" required />
                                <input type="email" placeholder="البريد الإلكتروني" required />
                            </div>

                            <textarea placeholder="اكتب رسالتك هنا..." rows={6} required />

                            <button type="submit" className="send-btn">
                                إرسال الرسالة
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;
