import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 */}

        <div className="footer-box">
          <h2>
            Luxe<span>Salon</span>
          </h2>

          <p>
            Experience luxury grooming with our professional stylists,
            premium products, and relaxing salon atmosphere.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Column 2 */}

        <div className="footer-box">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Column 3 */}

        <div className="footer-box">
          <h3>Our Services</h3>

          <a href="#">Hair Styling</a>
          <a href="#">Hair Coloring</a>
          <a href="#">Facial & Spa</a>
          <a href="#">Beard Grooming</a>
          <a href="#">Luxury Massage</a>
        </div>

        {/* Column 4 */}

        <div className="footer-box">
          <h3>Contact Info</h3>

          <p>
            <FaPhoneAlt />
            +91 98765 43210
          </p>

          <p>
            <FaEnvelope />
            info@luxesalon.com
          </p>

          <p>
            <FaMapMarkerAlt />
            Mumbai, Maharashtra
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} LuxeSalon. All Rights Reserved.
      </div>

    </footer>
  );
}