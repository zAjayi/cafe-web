import './Hero.css';
import heroImage from '../../assets/img/hero.jpeg';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1>Welcome to Royal Cafe</h1>
                    <p>Let Coffee Connect Us</p>
                    <p className="hero-description">
                        Experience the perfect blend of a cozy cafe atmosphere and a productive workspace.
                        Join us for great coffee, delicious food, and an inspiring environment to work or relax.
                    </p>
                    <div className="hero-buttons">
                        <a href="#services" className="btn btn-primary">Explore Services</a>
                        <a href="#contact" className="btn btn-secondary">Find Us</a>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-container">
                        <img src={heroImage} alt="Royal Cafe Interior" className="hero-img" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;