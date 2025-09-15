import './Services.css';
import coffeeCupImg from '../../assets/img/coffee-cup.jpeg';
import coworkingImg from '../../assets/img/coworking.jpeg';
import meetingRoomImg from '../../assets/img/meeting-room.jpeg';
import funImg from '../../assets/img/fun.jpeg';
import eventsImg from '../../assets/img/events.jpeg';
import ambianceImg from '../../assets/img/ambiance.jpeg';

const Services = () => {
    const services = [
        {
            title: "Premium Coffee",
            description: "Enjoy our carefully selected and expertly brewed coffee varieties from around the world.",
            image: coffeeCupImg,
            alt: "Premium coffee served at Royal Cafe"
        },
        {
            title: "Coworking Space",
            description: "Modern workstations with high-speed internet, perfect for remote work or studying.",
            image: coworkingImg,
            alt: "Modern coworking space setup"
        },
        {
            title: "Meeting Rooms",
            description: "Private meeting rooms equipped with presentation facilities for your business needs.",
            image: meetingRoomImg,
            alt: "Professional meeting room"
        },
        {
            title: "Recreation",
            description: "Fun and exciting activities to keep you entertained.",
            image: funImg,
            alt: "Fresh food and snacks"
        },
        {
            title: "Events Space",
            description: "Host your community events, workshops, or meetups in our versatile space.",
            image: eventsImg,
            alt: "Events and community space"
        },
        {
            title: "Ambiance",
            description: "Come spend some time in a serene environment with really nice ambiance and an aesthetically pleasing environment.",
            image: ambianceImg,
            alt: "Beautiful cafe ambiance"
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="services-header">
                    <h2>Our Services</h2>
                    <p>Everything you need for a productive day</p>
                </div>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-image-container">
                                <img
                                    src={service.image}
                                    alt={service.alt}
                                    className="service-image"
                                />
                            </div>
                            <div className="service-content">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;