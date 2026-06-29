import styles from './MapEmbed.module.css';

export default function MapEmbed() {
  // Safe responsive Google Maps embed iframe pointing to T. Nagar, Chennai area
  return (
    <div className={styles.mapContainer} role="presentation">
      <iframe
        title="Google Map showing SmileCare Dental Clinic location in Chennai, Tamil Nadu"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.7985605498385!2d80.22746261534352!3d13.040389690812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267100e018fc1%3A0x4e76e157e8e8e0fc!2sT.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1625012345678!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={styles.mapIframe}
      ></iframe>
    </div>
  );
}
