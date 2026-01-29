import { useEffect, useState, useRef } from "react";
import styles from "./HeroSection.module.css";

import bg1 from "../../assets/images/overlay.jpg";
import bg2 from "../../assets/images/aboutimg3.jpg";
import bg3 from "../../assets/images/aboutimg2.jpg";

interface Stat {
    value: number;
    label: string;
}

export default function HeroSection() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentBg, setCurrentBg] = useState(0);
    const [countedStats, setCountedStats] = useState<Stat[]>([
        { value: 0, label: "سنة خبرة" },
        { value: 0, label: "عميل سعيد" },
        { value: 0, label: "منتج متنوع" },
    ]);

    const statsRef = useRef<HTMLDivElement>(null);
    const hasCounted = useRef(false);

    const backgrounds = [bg1, bg2, bg3];

    const stats: Stat[] = [
        { value: 15, label: "سنة خبرة" },
        { value: 1000, label: "عميل سعيد" },
        { value: 50, label: "منتج متنوع" },
    ];

    // Background slider + initial load
    useEffect(() => {
        const loadTimer = setTimeout(() => setIsLoaded(true), 100);

        const sliderTimer = setInterval(() => {
            setCurrentBg((prev) => (prev + 1) % backgrounds.length);
        }, 5000);

        return () => {
            clearTimeout(loadTimer);
            clearInterval(sliderTimer);
        };
    }, []);

    // IntersectionObserver لتشغيل الأنيميشن عند scroll + count-up
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        statsRef.current?.classList.add(styles.loaded);

                        if (!hasCounted.current) {
                            hasCounted.current = true;

                            stats.forEach((stat, index) => {
                                let start = 0;
                                const end = stat.value;
                                const duration = 2000; // 2 ثانية أسرع
                                const startTime = performance.now();

                                const step = (currentTime: number) => {
                                    const progress = Math.min((currentTime - startTime) / duration, 1);
                                    const value = Math.floor(progress * end);
                                    setCountedStats((prev) => {
                                        const newStats = [...prev];
                                        newStats[index] = { value, label: prev[index].label };
                                        return newStats;
                                    });

                                    if (progress < 1) requestAnimationFrame(step);
                                };

                                requestAnimationFrame(step);
                            });
                        }
                    }
                });
            },
            { threshold: 0.5 }
        );

        if (statsRef.current) observer.observe(statsRef.current);

        return () => {
            if (statsRef.current) observer.unobserve(statsRef.current);
        };
    }, []);

    return (
        <section className={styles.heroSection}>
            {/* Background Slider */}
            <div className={styles.backgroundContainer}>
                {backgrounds.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt="خلفية"
                        className={`${styles.backgroundImage} ${index === currentBg ? styles.active : ""}`}
                    />
                ))}
                <div className={styles.gradientOverlay} />
            </div>

            {/* Content */}
            <div className={styles.mainContent}>
                <div className={styles.container}>
                    <div className={styles.textContent}>
                        <div className={`${styles.badge} ${isLoaded ? styles.loaded : ""}`}>
                            جودة عالية منذ سنوات
                        </div>

                        <h1 className={`${styles.heading} ${isLoaded ? styles.loaded : ""}`}>
                            شركة <span className={styles.headingHighlight}>آفاق صالح</span>
                        </h1>

                        <p className={`${styles.description} ${isLoaded ? styles.loaded : ""}`}>
                            شركة آفاق صالح أحد الأسماء الرائدة في مجال تجارة المواد الغذائية
                            والإنتاج الغذائي والتجارة العامة.
                        </p>

                        <div className={`${styles.buttonsContainer} ${isLoaded ? styles.loaded : ""}`}>
                            <button className={styles.primaryButton}>تواصل معنا</button>
                            <button className={styles.secondaryButton}>اعرف المزيد</button>
                        </div>

                        <div ref={statsRef} className={styles.statsContainer}>
                            {countedStats.map((s: Stat, idx: number) => (
                                <div key={s.label} className={styles.statItem}>
                                    <div className={styles.statValue}>
                                        {s.value}{s.label === "سنة خبرة" ? "+" : ""}
                                    </div>
                                    <div className={styles.statLabel}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
