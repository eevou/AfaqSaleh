import React, { useEffect, useRef } from 'react';
import './SectorsSection.css';

const SectorsSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    const sectors = [
        {
            title: "قطاع التجارة العامة",
            desc: "قطاع التجارة العامة يشمل بيع وشراء المنتجات والخدمات بين الشركات والمستهلكين. التجارة العامة هي العمود الفكري لأي اقتصاد.",
            icon: "https://cdn-icons-png.flaticon.com/512/11104/11104192.png",
            link: "/sectors/general-trade"
        },
        {
            title: "قطاع الدواجن",
            desc: "قطاع الدواجن يختص بتربية الطيور لإنتاج اللحوم والبيض. فيه مزارع متخصصة في الدجاج الأبيض البياض والبيض الأحمر.",
            icon: "https://cdn-icons-png.flaticon.com/512/10007/10007729.png",
            link: "/sectors/poultry"
        },
        {
            title: "قطاع المواد الغذائية",
            desc: "قطاع المواد الغذائية يهتم بإنتاج وتصنيع وتوزيع الأكل والمشروبات. الشركات في القطاع دا بتوفر منتجات زي الخبز، الحليب، العصائر والمعلبات.",
            icon: "https://cdn-icons-png.flaticon.com/512/3081/3081884.png",
            link: "/sectors/food"
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            { threshold: 0.2 }
        );

        const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
        elements?.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="sectors-wrapper" ref={sectionRef}>
            <div className="sectors-header animate-on-scroll fade-up">
                <h2 className="main-title">القطاعات</h2>
                <p className="sub-header">
                    القطاعات هي مجالات مختلفة للاقتصاد لإنتاج أو بيع السلع والخدمات
                </p>
            </div>

            <div className="sectors-grid">
                {sectors.map((item, index) => (
                    <div
                        className={`sector-card animate-on-scroll fade-up delay-${index + 1}`}
                        key={index}
                    >
                        <div className="sector-icon">
                            <img src={item.icon} alt={item.title} />
                        </div>

                        <h3 className="sector-title">{item.title}</h3>
                        <p className="sector-desc">{item.desc}</p>

                        {/* Simple Right Link */}
                        <a href={item.link} className="sector-link">
                            عرض التفاصيل
                            <span className="arrow">←</span>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SectorsSection;
