import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <span>CONTACT US</span>
        <h2>Book Your Appointment</h2>
        <p>
          We'd love to hear from you. Reach out today and let our experts give
          you the premium salon experience you deserve.
        </p>
      </div>

      <div className="contact-container">
        {/* Left */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          <div className="info-box">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>info@luxurysalon.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>Mumbai, Maharashtra</p>
            </div>
          </div>

          <div className="info-box">
            <FaClock />
            <div>
              <h4>Opening Hours</h4>
              <p>Mon - Sun : 9:00 AM - 9:00 PM</p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Email Address" />

          <input type="tel" placeholder="Phone Number" />

          <textarea
            rows="6"
            placeholder="Write Your Message..."
          ></textarea>

          <button type="submit">
            Book Appointment
          </button>
        </motion.form>
      </div>
    </section>
  );
}