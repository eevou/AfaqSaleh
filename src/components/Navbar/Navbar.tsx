import "./Navbar.css";
import logoImg from "../../assets/images/logo.png";

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">

            <ul className="nav-links">
                <li>الرئيسية</li>
                <li>من نحن</li>
                <li>قطاع المواد الغذائية</li>
                <li>قطاع الدواجن</li>
                <li>التجارة العامة</li>
                <li>عملاؤنا</li>
            </ul>

            <div className="logo">
                <img src={logoImg} alt="Logo" />
            </div>
        </nav>
    );
};

export default Navbar;
