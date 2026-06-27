import "./Services.css";
import { motion } from "framer-motion";
import {
  FaCut,
  FaSpa,
  FaPaintBrush,
  FaGem,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCut />,
    title: "Hair Styling",
    desc: "Professional haircuts, styling, and grooming tailored to your personality.",
  },
  {
    icon: <FaSpa />,
    title: "Facial & Spa",
    desc: "Luxury facial treatments and relaxing spa therapies for glowing skin.",
  },
  {
    icon: <FaPaintBrush />,
    title: "Hair Coloring",
    desc: "Premium hair coloring, highlights, and texture treatments by experts.",
  },
  {
    icon: <FaGem />,
    title: "Premium Grooming",
    desc: "Complete grooming packages with beard styling and skincare services.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-title">
        <span>WHAT WE OFFER</span>
        <h2>Our Premium Services</h2>
        <p>
          Experience world-class grooming and luxury treatments crafted
          especially for you.
        </p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <motion.div
            className="service-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

            <button>Read More</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}