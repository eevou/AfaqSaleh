import React, { useEffect, useRef, useState } from 'react';
import './AboutSection.css';

// استيراد الصور من المشروع
import EggImage from '../../assets/images/aboutimg1.jpg';
import ChickenImage from '../../assets/images/aboutimg2.jpg';
import FarmImage from '../../assets/images/aboutimg3.jpg';

interface AboutSectionProps {
  eggImage?: string;
  chickenImage?: string;
  farmImage?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  eggImage = EggImage,
  chickenImage = ChickenImage,
  farmImage = FarmImage,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false); // لو خرج من الرؤية نخفيه
          }
        });
      },
      {
        threshold: 0.2, // يظهر بعد 20% من السكشن
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className={`about-section ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="decorative-bg">
        <div className="circle-decoration circle-1"></div>
        <div className="circle-decoration circle-2"></div>
        <div className="wave-decoration"></div>
      </div>

      <div className="container">
        {/* الصور على الشمال */}
        <div className="about-images">
          <div className="top-image image-reveal">
            <img src={eggImage} alt="بيض طازج" loading="lazy" />
            <div className="image-overlay"></div>
          </div>
          <div className="bottom-images">
            <div className="image-wrapper image-reveal delay-1">
              <img src={chickenImage} alt="دجاج" loading="lazy" />
              <div className="image-overlay"></div>
            </div>
            <div className="image-wrapper image-reveal delay-2">
              <img src={farmImage} alt="مزرعة" loading="lazy" />
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>

        {/* النص على اليمين */}
        <div className="about-content content-reveal">
          <h2>عراقة في تجارة المواد الغذائية</h2>
          <div className="title-underline"></div>
          <p>
            شركة آفاق صالح تم إنشائها لترسيخ إرث عائلي عريق في مجال التجارة والأعمال منذ عشرات
            السنين فالشركة إمتداد للأعمال التجارية متعددة الأنشطة لمؤسسة الوالد/صالح غرم ملحان
            التي أنشأها وطورها المؤسس الوالد صالح بن غرم بن ملحان حيث نجح في إنشاء وتطوير كيان
            مؤسسي راسخ خلال ٧٥ عاما من العمل الدؤوب والرؤيه الثاقبة رغم الصعوبات والتحديات التي
            واجهها على مر السنوات.
          </p>
          <p>
            وفي السنوات الماضية قامت الشركة بخطوات تطويرية قائمه على الموثوقية والمصداقة التي
            تميزت بها أعمال المؤسس الأول لهذا الكيان واستثمرت الشركة في إستكمال خطوات التطوير
            وتنمية الأعمال في عدة مجالات والتوسع المدروس في أعمالها مع الحفاظ على الجودة والخدمة
            المتميزة للعملاء و تطوير وتحديث أنظمة الشركة الإدارية والمالية و اللوجستية لتحقيق
            أفضل النتائج والاستدامة بما يعود بالفائدة على الشركة وعملائها الذين يعتبرون شركاء نجاح.
          </p>
          <button className="read-more-btn">
            <span>عرض المزيد</span>
            <svg
              className="btn-arrow"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.5 5L7.5 10L12.5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
