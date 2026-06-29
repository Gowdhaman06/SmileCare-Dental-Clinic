import styles from './MapEmbed.module.css';

export default function MapEmbed() {
  // Safe responsive Google Maps embed iframe pointing to Beverly Hills area
  return (
    <div className={styles.mapContainer} role="presentation">
      <iframe
        title="Google Map showing SmileCare Dental Clinic location in Beverly Hills, CA"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.5362149591456!2d-118.40293108478415!3d34.07361998060012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d1b73f%3A0x675fca9b8fe324ab!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1625012345678!5m2!1sen!2sus"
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
