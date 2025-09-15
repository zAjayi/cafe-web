import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="navbar-logo">
                    <a href="#home">Royal Cafe</a>
                </div>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <div className="menu-links">
                        <a href="#home" onClick={closeMenu}>Home</a>
                        <a href="#services" onClick={closeMenu}>Services</a>
                        <a href="#contact" onClick={closeMenu}>Contact</a>
                    </div>

                    {/* This button will show in mobile menu */}
                    <a href="#resort" className="resort-button" onClick={closeMenu}>
                        Peace Royal Resort
                        <span className="arrow-icon">→</span>
                    </a>
                </div>

                <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    <div className={`hamburger ${isOpen ? 'active' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;