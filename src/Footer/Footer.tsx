import React from 'react';
import './Footer.css';
import logo from '../assets/images/logo.png';
import partner1 from '../assets/images/logos/1.jpg';
import partner2 from '../assets/images/logos/2.jpg';
import partner3 from '../assets/images/logos/3.jpg';
import partner4 from '../assets/images/logos/4.jpg';
import partner5 from '../assets/images/logos/5.jpg';
import partner6 from '../assets/images/logos/6.jpg';
import partner7 from '../assets/images/logos/7.png';
import partner8 from '../assets/images/logos/8.png';

const Footer: React.FC = () => {
    const partners = [
        { src: partner1, alt: 'Manuel' },
        { src: partner2, alt: 'Othaim' },
        { src: partner3, alt: 'Almarai' },
        { src: partner4, alt: 'Nadec' },
        { src: partner5, alt: 'Sadafco' },
        { src: partner6, alt: 'Savola' },
        { src: partner7, alt: 'Alfaisaliah' },
        { src: partner8, alt: 'Alhokair' },
    ];

    return (
        <footer className="main-footer">
            <div className="partners-section">
                <div className="partners-track">
                    <div className="partners-container">
                        {partners.map((partner, index) => (
                            <div key={`partner-1-${index}`} className="partner-item">
                                <img src={partner.src} alt={partner.alt} />
                            </div>
                        ))}
                        {partners.map((partner, index) => (
                            <div key={`partner-2-${index}`} className="partner-item">
                                <img src={partner.src} alt={partner.alt} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer-content">
                <div className="footer-grid">

                    <div className="footer-col about-col fade-in-up">
                        <img src={logo} alt="Afaq Saleh Logo" className="footer-logo" />
                        <p>هناك العديد من الأنواع المتوفرة لنصوص لوريم إيبسوم، ولكن الغالبية قد تعرضت للتعديل.</p>
                        <div className="social-links">
                            <a href="#" className="social-link">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="social-link">
                                <i className="fab fa-facebook"></i>
                            </a>
                            <a href="#" className="social-link">
                                <i className="fab fa-pinterest"></i>
                            </a>
                            <a href="#" className="social-link">
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                    </div>

                    <div className="footer-col links-col fade-in-up delay-1">
                        <h3>استكشف</h3>
                        <ul>
                            <li><a href="#">من نحن</a></li>
                            <li><a href="#">الخدمات</a></li>
                            <li><a href="#">مشاريعنا</a></li>
                            <li><a href="#">تعرف على المزارعين</a></li>
                            <li><a href="#">آخر الأخبار</a></li>
                            <li><a href="#">اتصل بنا</a></li>
                        </ul>
                    </div>

                    <div className="footer-col news-col fade-in-up delay-2">
                        <h3>الأخبار</h3>
                        <div className="news-item">
                            <p>إعادة إنتاج الغذاء إلى المدن</p>
                            <span>5 يوليو، 2022</span>
                        </div>
                        <div className="news-item">
                            <p>مستقبل الزراعة، حلول الري الذكي</p>
                            <span>5 يوليو، 2022</span>
                        </div>
                    </div>

                    <div className="footer-col contact-col fade-in-up delay-3">
                        <h3>اتصال</h3>
                        <p><i className="fas fa-phone"></i> 666 888 0000</p>
                        <p><i className="fas fa-envelope"></i> needhelp@company.com</p>
                        <p><i className="fas fa-map-marker-alt"></i> 80 شارع جولدن بروكين، نيويورك، أمريكا</p>

                        <div className="newsletter">
                            <input type="email" placeholder="عنوان بريدك الإلكتروني" />
                            <button><i className="fas fa-paper-plane"></i></button>
                        </div>
                    </div>

                </div>
            </div>

            <div className="footer-bottom">
                <div className="bottom-container">
                    <p>© جميع الحقوق محفوظة 2024 بواسطة Saif Themes</p>
                    <div className="bottom-links">
                        <a href="#">شروط الاستخدام</a>
                        <span>|</span>
                        <a href="#">سياسة الخصوصية</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
