import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle the form submission
        console.log('Form submitted:', formData);
        // Reset form
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-header">
                    <h2>Contact & Location</h2>
                    <p>Visit us or get in touch</p>
                </div>

                <div className="contact-content">
                    <div className="contact-info">
                        <div className="info-item">
                            <h3>Address</h3>
                            <p>Peace Royal Resort</p>
                            <p>Abuja, Nigeria</p>
                        </div>

                        <div className="info-item">
                            <h3>Hours</h3>
                            <p>Monday - Friday: 8am - 10pm</p>
                            <p>Saturday: 8am - 10pm</p>
                            <p>Sunday: 12pm - 10pm</p>
                        </div>

                        <div className="info-item">
                            <h3>Contact</h3>
                            <p>Phone: (123) 456-7890</p>
                            <p>Email: hello@royalcafe.com</p>
                        </div>
                    </div>

                    <div className="contact-form">
                        <h3>Send us a message</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">Send Message</button>
                        </form>
                    </div>
                </div>

                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.4145208373725!2d7.411264210489499!3d9.116979490910174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104ddf8b22f83d41%3A0x365ae61733d1405e!2sPeace%20Royal%20Resort!5e0!3m2!1sen!2sng!4v1757894076300!5m2!1sen!2sng"
                        width="600"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Peace Royal Resort Location"
                    />
                </div>
            </div>
        </section>
    );
};

export default Contact;