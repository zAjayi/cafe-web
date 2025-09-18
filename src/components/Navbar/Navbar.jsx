import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    // Close menu when clicking outside or on window resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsOpen(false);
            }
        };

        const handleClickOutside = (event) => {
            if (isOpen && !event.target.closest('.navbar')) {
                setIsOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        document.addEventListener('click', handleClickOutside);

        return () => {
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('click', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="navbar-logo">
                    <a href="#home" onClick={closeMenu}>Royal Cafe</a>
                </div>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <div className="menu-links">
                        <a href="#home" onClick={closeMenu}>Home</a>
                        <a href="#services" onClick={closeMenu}>Services</a>
                        <a href="#contact" onClick={closeMenu}>Contact</a>
                    </div>

                    <a href="#resort" className="resort-button mobile-only" onClick={closeMenu}>
                        Peace Royal Resort
                        <span className="arrow-icon">→</span>
                    </a>
                </div>

                {/* Desktop resort button */}
                <a href="#resort" className="resort-button desktop-only">
                    Peace Royal Resort
                    <span className="arrow-icon">→</span>
                </a>

                <button
                    className="navbar-toggle"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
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