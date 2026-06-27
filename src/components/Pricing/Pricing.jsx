import "./Pricing.css";
import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const plans = [
  {
    title: "Basic Grooming",
    price: "₹499",
    services: [
      "Hair Cut",
      "Beard Styling",
      "Hair Wash",
      "Basic Hair Styling",
    ],
    featured: false,
  },
  {
    title: "Premium Care",
    price: "₹999",
    services: [
      "Hair Cut",
      "Luxury Facial",
      "Head Massage",
      "Hair Spa",
      "Beard Styling",
    ],
    featured: true,
  },
  {
    title: "Royal Package",
    price: "₹1499",
    services: [
      "Premium Haircut",
      "Hair Coloring",
      "Luxury Spa",
      "Facial Treatment",
      "Beard Grooming",
      "Head Massage",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-heading">
        <span>OUR PRICING</span>
        <h2>Choose Your Package</h2>
        <p>
          Affordable luxury grooming packages designed to suit every style and
          lifestyle.
        </p>
      </div>

      <div className="pricing-container">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            className={`pricing-card ${plan.featured ? "featured" : ""}`}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {plan.featured && <div className="popular">Most Popular</div>}

            <h3>{plan.title}</h3>

            <h1>{plan.price}</h1>

            <ul>
              {plan.services.map((item, i) => (
                <li key={i}>
                  <FaCheck />
                  {item}
                </li>
              ))}
            </ul>

            <button>Book Now</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}