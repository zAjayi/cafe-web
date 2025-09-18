import { useEffect } from 'react';
import './ComingSoon.css';

const ComingSoon = () => {
    useEffect(() => {
        // Scroll to top when component mounts
        window.scrollTo(0, 0);
    }, []);

    const handleBackClick = () => {
        // Smooth scroll to top of Royal Cafe page
        window.location.href = '#home';
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    return (
        <div className="coming-soon">
            <div className="coming-soon-container">
                <button
                    className="back-button"
                    onClick={handleBackClick}
                    aria-label="Back to Royal Cafe"
                >
                    <span className="back-arrow">←</span>
                    Back to Royal Cafe
                </button>

                <div className="coming-soon-content">
                    <div className="logo-section">
                        <h1>Peace Royal Resort</h1>
                        <div className="logo-underline"></div>
                    </div>

                    <div className="main-content">
                        <h2>Coming Soon</h2>
                        <p className="subtitle">
                            Experience luxury and tranquility like never before
                        </p>

                        <div className="description">
                            <p>
                                We're crafting an extraordinary resort experience that combines
                                world-class hospitality with serene natural beauty. Our doors will
                                open soon to welcome you to a haven of peace and luxury.
                            </p>
                        </div>

                        <div className="features-grid">
                            <div className="feature-item">
                                <div className="feature-icon">🏨</div>
                                <h3>Luxury Suites</h3>
                                <p>Elegantly designed accommodations</p>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">🌿</div>
                                <h3>Spa & Wellness</h3>
                                <p>Rejuvenating treatments and therapies</p>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">🍽️</div>
                                <h3>Fine Dining</h3>
                                <p>Exquisite culinary experiences</p>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">🏊</div>
                                <h3>Premium Amenities</h3>
                                <p>Pool, fitness center, and more</p>
                            </div>
                        </div>

                        <div className="notify-section">
                            <h3>Be the first to know</h3>
                            <p>Subscribe to get notified when we launch</p>
                            <form className="notify-form">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    required
                                />
                                <button type="submit">Notify Me</button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="coming-soon-footer">
                    <p>&copy; {new Date().getFullYear()} Peace Royal Resort. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default ComingSoon;
