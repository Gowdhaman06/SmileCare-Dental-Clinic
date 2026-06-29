import Link from 'next/link';
import Image from 'next/image';
import { FaUserMd, FaMicroscope, FaRegSmileBeam, FaHospitalSymbol, FaPhoneAlt, FaCalendarCheck, FaClock } from 'react-icons/fa';
import Hero from '@/components/Hero/Hero';
import DoctorCard from '@/components/DoctorCard/DoctorCard';
import ReviewsCarousel from '@/components/ReviewsCarousel/ReviewsCarousel';
import MapEmbed from '@/components/MapEmbed/MapEmbed';
import { doctorsData, servicesData, reviewsData } from '@/utils/mockData';

// Inline styling module or utility classes
export default function Home() {
  // Take first 3 featured services and first 3 doctors for home page preview
  const featuredServices = servicesData.slice(0, 3);
  const featuredDoctors = doctorsData.slice(0, 3);

  return (
    <>
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Emergency Call Banner */}
      <section
        style={{
          background: 'var(--secondary)',
          color: 'white',
          padding: '2.5rem 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
        aria-label="Emergency Notice"
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <FaHospitalSymbol style={{ fontSize: '2.5rem', color: 'var(--danger)', flexShrink: 0 }} />
            <div>
              <h2 style={{ color: 'white', fontSize: '1.4rem', fontWeight: 700 }}>Facing an Oral Health Emergency?</h2>
              <p style={{ color: '#CBD5E1', fontSize: '0.95rem', marginTop: '0.25rem' }}>
                We provide immediate root canals, pain relief, and emergency extractions 24/7.
              </p>
            </div>
          </div>
          <a
            href="tel:+18005550199"
            style={{
              background: 'var(--danger)',
              color: 'white',
              padding: '0.85rem 1.75rem',
              borderRadius: 'var(--border-radius-sm)',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
            }}
          >
            <FaPhoneAlt /> Call Emergency Hotline
          </a>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Why Choose Us">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
              Our Practice Difference
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Why Patients Trust SmileCare
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              We are committed to providing customized treatment paths using advanced dental tech, ensuring a high-quality, comfortable experience.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {/* Card 1 */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <FaUserMd />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>Expert Specialists</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Our doctors are Ivy-League trained board-certified dentists with extensive clinical backgrounds in cosmetic and restorative dentistry.
              </p>
            </div>
            {/* Card 2 */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <FaMicroscope />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>Advanced Equipment</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                We utilize digital 3D scans, intraoral cameras, and low-radiation digital radiography for ultra-precise diagnostics and treatment.
              </p>
            </div>
            {/* Card 3 */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <FaRegSmileBeam />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>Painless Experience</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                We prioritize your peace of mind. Our team uses gentle numbing, soft lasers, and twilight sedation option to ensure a stress-free visit.
              </p>
            </div>
            {/* Card 4 */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                <FaHospitalSymbol />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>Emergency Ready</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Dental pain doesn&apos;t wait. We have on-call specialists available 24/7 to resolve knocked-out teeth, wisdom aches, or abscesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Services Section */}
      <section className="section-padding" aria-label="Featured Services">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
                Featured Treatments
              </span>
              <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
                Premium Services We Offer
              </h2>
            </div>
            <Link
              href="/services"
              style={{
                color: 'var(--primary)',
                fontWeight: 600,
                borderBottom: '2px solid var(--primary)',
                paddingBottom: '2px',
              }}
            >
              View All Services &rarr;
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            {featuredServices.map((svc) => (
              <article key={svc.id} className="premium-card" style={{ display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
                <div style={{ position: 'relative', width: '100%', height: '220px' }}>
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--secondary)' }}>{svc.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{svc.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: 'auto' }}>
                    <span>Duration: <strong>{svc.duration}</strong></span>
                    <span>Estimate: <strong>{svc.priceRange}</strong></span>
                  </div>
                  <Link
                    href={`/appointment?treatment=${svc.id}`}
                    style={{
                      background: 'var(--primary-light)',
                      color: 'var(--primary)',
                      padding: '0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      textAlign: 'center',
                      fontWeight: 600,
                      marginTop: '0.5rem',
                    }}
                  >
                    Request Appointment
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Doctors Preview */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Doctors Preview">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
              Ivy-League Expertise
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Meet Our Board-Certified Doctors
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Our specialists are recognized industry leaders dedicated to providing gentle, highly personalized patient care.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {featuredDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link
              href="/doctors"
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '0.875rem 2.5rem',
                borderRadius: 'var(--border-radius-sm)',
                fontWeight: 600,
                display: 'inline-block',
                boxShadow: 'var(--shadow)',
              }}
            >
              Meet Our Entire Team
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Patient Testimonials */}
      <section className="section-padding" aria-label="Patient Testimonials">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
              Patient Reviews
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              What Our Patients Say
            </h2>
          </div>

          <ReviewsCarousel reviews={reviewsData} />
        </div>
      </section>

      {/* 7. Appointment CTA Banner */}
      <section
        style={{
          background: 'linear-gradient(to right, var(--secondary) 0%, #1e3a8a 100%)',
          color: 'white',
          padding: '5rem 0',
          position: 'relative',
          overflow: 'hidden',
        }}
        aria-label="Schedule Banner"
      >
        <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ color: 'white', fontSize: '2.25rem', fontWeight: 800 }}>Ready to Transform Your Smile?</h2>
            <p style={{ color: '#E2E8F0', marginTop: '1rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Book an appointment online in less than two minutes. Select your doctor, preferred treatment, and convenient time slot.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaCalendarCheck style={{ color: 'var(--primary)' }} />
                <span>Instant Confirmation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaClock style={{ color: 'var(--primary)' }} />
                <span>Flexible Time Slots</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Link
              href="/appointment"
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '1.25rem 2.5rem',
                borderRadius: 'var(--border-radius-sm)',
                fontWeight: 700,
                fontSize: '1.1rem',
                boxShadow: '0 10px 20px rgba(30, 136, 229, 0.4)',
                textAlign: 'center',
                width: '100%',
                maxWidth: '320px',
              }}
            >
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Google Maps Section */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Clinic Directions">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', alignItems: 'center' }}>
            {/* Map Embed */}
            <MapEmbed />

            {/* Address Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
                  Our Location
                </span>
                <h2 style={{ fontSize: '2rem', marginTop: '0.25rem', color: 'var(--secondary)' }}>
                  How to Find Us
                </h2>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                We are conveniently located in Beverly Hills, CA, with dedicated garage parking available for patients. Our clinic is fully wheelchair-accessible.
              </p>
              <div>
                <h4 style={{ color: 'var(--secondary)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Clinic Address</h4>
                <p>100 Dental Care Circle, Suite A, Beverly Hills, CA 90210</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--secondary)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Transit Access</h4>
                <p style={{ color: 'var(--text-muted)' }}>Bus lines 20 & 720 stop directly in front of the medical complex. Valet parking is available at the east entrance.</p>
              </div>
              <a
                href="https://maps.google.com/?q=Beverly+Hills+CA+90210"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--primary)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  alignSelf: 'flex-start',
                }}
              >
                Get Driving Directions &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
