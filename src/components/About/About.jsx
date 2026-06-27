import "./About.css";
import { motion } from "framer-motion";
import {
  FaAward,
  FaCut,
  FaUser,
  FaCheckCircle,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <motion.div
          className="about-images"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
            alt="Salon"
            className="main-image"
          />

          <div className="experience-card">
            <FaAward className="award-icon" />
            <h2>12+</h2>
            <span>Years Of Excellence</span>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            ABOUT OUR SALON
          </span>

          <h2>
            Elevating Your Style With
            <br />
            Luxury Grooming &
            <br />
            Premium Hair Care.
          </h2>

          <p>
            At Luxe Salon we combine modern styling,
            professional grooming and premium products
            to deliver a world-class experience for every client.
            Every haircut is designed with precision and passion.
          </p>

          <div className="about-features">

            <div className="feature">
              <FaCut />

              <div>
                <h4>Expert Hair Styling</h4>

                <p>
                  Personalized hairstyles crafted by experienced professionals.
                </p>
              </div>
            </div>

            <div className="feature">
              <FaUser />

              <div>
                <h4>Certified Stylists</h4>

                <p>
                  Skilled barbers delivering premium grooming experiences.
                </p>
              </div>
            </div>

            <div className="feature">
              <FaCheckCircle />

              <div>
                <h4>Premium Products</h4>

                <p>
                  Only high-quality grooming products for healthy hair and skin.
                </p>
              </div>
            </div>

          </div>

          <button className="about-btn">
            Discover More
          </button>

        </motion.div>

      </div>
    </section>
  );
};

export default About;