import React, { useEffect, useRef, useState } from 'react';
import './FeaturesSection.css';

import mainTractor from '../assets/images/aboutimg1.jpg';
import farmerWorking from '../assets/images/aboutimg2.jpg';
import partnersLogo from '../assets/images/aboutimg3.jpg';
import smallSideImg from '../assets/images/logos/1.jpg';

const FeaturesSection: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [imageOffsets, setImageOffsets] = useState({ top: 0, large: 0 });
    const sectionRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const scrollProgress = (window.innerHeight - rect.top) / window.innerHeight;

            if (scrollProgress > 0 && scrollProgress < 2) {
                setImageOffsets({
                    top: scrollProgress * 15,
                    large: scrollProgress * 10,
                });
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="features-section" ref={sectionRef}>
            <div className="features-decorations">
                <div className="decoration-line line-1"></div>
                <div className="decoration-line line-2"></div>
                <div className="decoration-dot dot-1"></div>
                <div className="decoration-dot dot-2"></div>
            </div>

            <div className={`features-container ${isVisible ? 'animate-in' : ''}`} ref={containerRef}>

                <div className="features-text-content">
                    <div className="badge-wrapper">
                        <span className="badge-dot"></span>
                        <span className="badge-text">صحتك أمانة</span>
                    </div>

                    <h2 className="section-title">
                        نقود سوق الزراعة بمنتجات غذائية صحية وآمنة بمعايير جودة عالية من المزرعة إلى المستهلك.
                        <div className="title-accent"></div>
                    </h2>

                    <p className="section-p">
                        تتعدد المنتجات الزراعية في الأسواق، لكن القليل منها فقط يلتزم بمعايير الجودة والسلامة الغذائية.
                        نحن نحرص على تقديم منتجات مختارة بعناية تضمن الطزاجة والقيمة الغذائية.
                    </p>

                    <div className="info-row">
                        <div className="small-feature-img">
                            <div className="img-overlay"></div>
                            <img src={smallSideImg} alt="Healthy Quality" />
                        </div>

                        <div className="check-list">
                            <h4 className="list-title">صحة وجودة المنتجات الغذائية</h4>
                            <ul>
                                <li>
                                    <span className="check-mark">✓</span>
                                    <span>فحص دوري للجودة</span>
                                </li>
                                <li>
                                    <span className="check-mark">✓</span>
                                    <span>التزام بالمعايير الصحية</span>
                                </li>
                                <li>
                                    <span className="check-mark">✓</span>
                                    <span>منتجات طازجة وآمنة 100%</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <button className="cta-button">
                        <span>الشهادات</span>
                        <div className="button-shine"></div>
                    </button>
                </div>

                <div className="features-grid-layout">
                    <div className="grid-item top-img" style={{ transform: `translateY(${imageOffsets.top}px)` }}>
                        <div className="image-wrapper">
                            <img src={farmerWorking} alt="Farmer with harvest" />
                            <div className="image-overlay-gradient"></div>
                        </div>
                    </div>

                    <div className="grid-item large-img" style={{ transform: `translateY(${imageOffsets.large}px)` }}>
                        <div className="image-wrapper">
                            <img src={mainTractor} alt="Tractor in field" />
                            <div className="image-overlay-gradient"></div>
                        </div>
                    </div>

                    <div className="grid-item stats-card">
                        <div className="stats-background">
                            <img src={partnersLogo} alt="Partners Map" className="map-bg" />
                        </div>
                        <div className="stats-content">
                            <span className="number">20</span>
                            <span className="sub-text">شركاء عالمي</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default FeaturesSection;
