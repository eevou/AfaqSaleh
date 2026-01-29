import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/Hero/HeroSection";
import AboutSection from "../components/Aboutsection/AboutSection";
import SectorsSection from "../components/SectorsSection/SectorsSection";
import QuestionsSection from "../QuestionsSection/QuestionsSection";
import FeaturesSection from "../FeaturesSection/FeaturesSection";
import ContactSection from "../ContactSection/ContactSection";
import Footer from "../Footer/Footer";
const Home: React.FC = () => {
    return (
        <>
            <Navbar />
            <HeroSection />
            <AboutSection />
            <SectorsSection />
            <QuestionsSection />
            <FeaturesSection />
            <ContactSection />
            <Footer />
        </>
    );
};

export default Home;
