'use client';

import { useState, useEffect } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaArrowUp } from 'react-icons/fa';
import styles from './FloatingWidgets.module.css';

export default function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleEmergencyCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Analytics or click tracking can go here
    console.log('Emergency floating button clicked.');
  };

  const handleWhatsAppChat = () => {
    console.log('WhatsApp floating widget clicked.');
  };

  return (
    <>
      {/* Left-floating Emergency Dial Widget */}
      <div className={`${styles.widgetContainer} ${styles.leftWidgets}`} aria-label="Emergency actions">
        <a
          href="tel:+914423456789"
          className={`${styles.floatBtn} ${styles.emergencyBtn}`}
          onClick={handleEmergencyCall}
          aria-label="Call 24/7 Dental Emergency Line"
        >
          <FaPhoneAlt aria-hidden="true" />
          <span className={styles.pulseRing}></span>
          <span className={`${styles.tooltip} ${styles.leftTooltip}`}>24/7 Emergency Line</span>
        </a>
      </div>

      {/* Right-floating Actions: ScrollToTop & WhatsApp Chat */}
      <div className={`${styles.widgetContainer} ${styles.rightWidgets}`} aria-label="Quick site actions">
        {/* Scroll To Top */}
        <button
          onClick={scrollToTop}
          className={`${styles.floatBtn} ${styles.scrollTopBtn} ${
            showScrollTop ? styles.scrollTopBtnVisible : ''
          }`}
          aria-label="Scroll back to top of page"
          type="button"
        >
          <FaArrowUp aria-hidden="true" />
          <span className={`${styles.tooltip} ${styles.rightTooltip}`}>Scroll to Top</span>
        </button>

        {/* WhatsApp Widget */}
        <a
          href="https://wa.me/914423456789?text=Hello%20SmileCare%20Dental%20Clinic%2C%20I%20would%20like%20to%20ask%20a%20question%20about%20treatments."
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppChat}
          className={`${styles.floatBtn} ${styles.whatsappBtn}`}
          aria-label="Chat with SmileCare on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
          <span className={`${styles.tooltip} ${styles.rightTooltip}`}>Chat on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
