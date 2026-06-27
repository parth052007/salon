import "./Hero.css";
import { motion } from "framer-motion";
import { FaPlay, FaStar } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-left">

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            Luxury Grooming Since 2012
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >
            Redefining
            <span> Men's Grooming </span>
            With Style &
            Precision.
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .5 }}
          >
            Experience premium haircuts, beard styling,
            luxury facials and grooming services crafted
            by professional stylists in a modern salon
            environment.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .8 }}
          >
            <button className="primary-btn">
              Book Appointment
            </button>

            <button className="secondary-btn">
              <FaPlay />
              Watch Video
            </button>
          </motion.div>

          <motion.div
            className="hero-rating"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >

            <div className="stars">

              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />

            </div>

            <div>

              <h4>4.9 / 5 Rating</h4>

              <span>
                Trusted by 5000+ Happy Customers
              </span>

            </div>

          </motion.div>

        </div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          <img
            src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1000&auto=format&fit=crop"
            alt="Salon"
            className="hero-image"
          />

          <div className="floating-card card-one">

            <h3>5000+</h3>

            <p>Happy Clients</p>

          </div>

          <div className="floating-card card-two">

            <h3>12+</h3>

            <p>Years Experience</p>

          </div>

          <div className="floating-card card-three">

            <h3>20+</h3>

            <p>Professional Stylists</p>

          </div>

        </motion.div>

      </div>
            {/* Scroll Indicator */}

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span>Scroll Down</span>

        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </motion.div>

      {/* Background Glow */}

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      {/* Decorative Blur Circles */}

      <div className="blur-circle blur-one"></div>
      <div className="blur-circle blur-two"></div>

      {/* Social Proof */}

      <motion.div
        className="hero-proof"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <div className="proof-images">

          <img
            src="https://i.pravatar.cc/100?img=11"
            alt=""
          />

          <img
            src="https://i.pravatar.cc/100?img=15"
            alt=""
          />

          <img
            src="https://i.pravatar.cc/100?img=18"
            alt=""
          />

          <img
            src="https://i.pravatar.cc/100?img=22"
            alt=""
          />

        </div>

        

      </motion.div>

    </section>
  );
};

export default Hero;