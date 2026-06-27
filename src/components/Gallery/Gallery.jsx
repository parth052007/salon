import "./Gallery.css";
import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800",
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800",
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800",
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-heading">
        <span>OUR GALLERY</span>
        <h2>Luxury Looks & Transformations</h2>
        <p>
          Explore some of our finest hairstyles, grooming sessions, and premium
          salon experiences.
        </p>
      </div>

      <div className="gallery-container">
        {images.map((image, index) => (
          <motion.div
            className="gallery-card"
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={image} alt="Salon Gallery" />

            <div className="gallery-overlay">
              <h3>Premium Style</h3>
              <p>Luxury Grooming</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}