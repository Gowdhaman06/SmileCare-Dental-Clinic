import Link from 'next/link';
import { FaTooth, FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Clinic Footer Section">
      <div className={`${styles.grid} container`}>
        {/* Brand Column */}
        <div className={styles.col}>
          <Link href="/" className={styles.logo} aria-label="SmileCare Dental Clinic Home">
            <span className={styles.logoIcon}>
              <FaTooth size={26} />
            </span>
            <span>SmileCare</span>
          </Link>
          <p className={styles.desc}>
            SmileCare Dental Clinic is dedicated to providing premium-quality dental care in a comfortable, state-of-the-art facility. Your healthy, glowing smile is our ultimate priority.
          </p>
          <div className={styles.socials}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Visit Facebook Page">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Visit Instagram Profile">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Visit Twitter Profile">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div className={styles.col}>
          <h2 className={styles.title}>Quick Links</h2>
          <ul className={styles.links}>
            <li className={styles.linkItem}><Link href="/">Home</Link></li>
            <li className={styles.linkItem}><Link href="/about">About Us</Link></li>
            <li className={styles.linkItem}><Link href="/services">Our Services</Link></li>
            <li className={styles.linkItem}><Link href="/doctors">Our Doctors</Link></li>
            <li className={styles.linkItem}><Link href="/testimonials">Patient reviews</Link></li>
            <li className={styles.linkItem}><Link href="/appointment">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Opening Hours Column */}
        <div className={styles.col}>
          <h2 className={styles.title}>Opening Hours</h2>
          <ul className={styles.hoursList}>
            <li className={styles.hourRow}>
              <span>Monday - Friday</span>
              <strong>9:00 AM - 6:00 PM</strong>
            </li>
            <li className={styles.hourRow}>
              <span>Saturday</span>
              <strong>9:00 AM - 2:00 PM</strong>
            </li>
            <li className={styles.hourRow}>
              <span>Sunday</span>
              <strong style={{ color: 'var(--danger)' }}>Closed</strong>
            </li>
            <li className={styles.hourRow}>
              <span>Emergencies</span>
              <strong style={{ color: 'var(--accent)' }}>24/7 Available</strong>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className={styles.col}>
          <h2 className={styles.title}>Contact Info</h2>
          <ul className={styles.contactList}>
            <li className={styles.contactItem}>
              <FaMapMarkerAlt className={styles.contactIcon} aria-hidden="true" />
              <span>100 Dental Care Circle, Suite A, Beverly Hills, CA 90210</span>
            </li>
            <li className={styles.contactItem}>
              <FaPhoneAlt className={styles.contactIcon} aria-hidden="true" />
              <a href="tel:+18005550199">+1 (800) 555-0199</a>
            </li>
            <li className={styles.contactItem}>
              <FaEnvelope className={styles.contactIcon} aria-hidden="true" />
              <a href="mailto:info@smilecaredental.com">info@smilecaredental.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`${styles.bottom} container`}>
        <p>&copy; {currentYear} SmileCare Dental Clinic. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
