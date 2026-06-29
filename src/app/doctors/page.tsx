import { Metadata } from 'next';
import DoctorCard from '@/components/DoctorCard/DoctorCard';
import { doctorsData } from '@/utils/mockData';

export const metadata: Metadata = {
  title: 'Our Doctors',
  description: 'Meet our board-certified dental specialists at SmileCare. Expert cosmetic dentists, orthodontists, oral surgeons, and pediatric dentists ready to serve you.',
};

export default function DoctorsPage() {
  return (
    <>
      {/* Page Header */}
      <section
        style={{
          background: 'linear-gradient(to right, #0F4C81, #1E88E5)',
          color: 'white',
          padding: '4rem 0',
          textAlign: 'center',
        }}
        aria-label="Doctors Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>Our Medical Team</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Board-Certified Specialists Committed to Your Oral Health
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="section-padding" aria-label="Doctors Listing">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
              Expert Practitioners
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Meet the SmileCare Team
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Our specialists bring a combined 53+ years of clinical experience across all major dental disciplines, dedicated to transforming smiles and improving lives.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {doctorsData.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section-padding"
        style={{ background: 'var(--background-alt)', textAlign: 'center' }}
        aria-label="Team CTA"
      >
        <div className="container" style={{ maxWidth: '650px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--secondary)' }}>Ready to Book with a Specialist?</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', lineHeight: 1.7 }}>
            Choose your preferred doctor, treatment type, and time slot. We will confirm your appointment within minutes.
          </p>
          <a
            href="/appointment"
            style={{
              display: 'inline-block',
              marginTop: '2rem',
              background: 'var(--primary)',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: 'var(--border-radius-sm)',
              fontWeight: 700,
              boxShadow: '0 4px 14px rgba(30,136,229,0.3)',
            }}
          >
            Book an Appointment
          </a>
        </div>
      </section>
    </>
  );
}
