import Link from 'next/link';
import Image from 'next/image';
import { FaAward, FaCalendarAlt, FaPhoneAlt } from 'react-icons/fa';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Welcome Banner">
      <div className={`${styles.grid} container`}>
        {/* Left column: Text Content */}
        <div className={styles.content}>
          <div className={styles.badge} role="status">
            <span className={styles.badgeDot}></span>
            <span>Welcome to SmileCare Dental Clinic</span>
          </div>
          <h1 className={styles.title}>
            Experience Premium <br />
            <span className={styles.titleHighlight}>Dental Care</span> For Your Family
          </h1>
          <p className={styles.description}>
            We combine world-class dental expertise, advanced diagnostic technologies, and a calm, luxurious clinic environment to deliver the highest standard of oral care in Chennai, Tamil Nadu. Your smile is in expert hands.
          </p>
          <div className={styles.actions}>
            <Link href="/appointment" className={styles.primaryBtn} aria-label="Book an appointment online">
              <FaCalendarAlt style={{ marginRight: '8px' }} /> Book Appointment
            </Link>
            <a href="tel:+914423456789" className={styles.secondaryBtn} aria-label="Call emergency clinic line">
              <FaPhoneAlt style={{ marginRight: '8px' }} /> Call Emergency
            </a>
          </div>
        </div>

        {/* Right column: Image & Floating Trust Card */}
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
              alt="State of the art SmileCare dental surgery room"
              fill
              priority
              className={styles.image}
              sizes="(max-width: 968px) 100vw, 50vw"
            />
          </div>
          {/* Trust Floating Badge */}
          <div className={styles.floatCard} aria-hidden="true">
            <div className={styles.floatIcon}>
              <FaAward />
            </div>
            <div className={styles.floatText}>
              <h4>Top Rated Clinic</h4>
              <p>Ranked #1 for Esthetic Dentistry (2025)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
