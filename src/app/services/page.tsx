import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaClock, FaDollarSign } from 'react-icons/fa';
import { servicesData } from '@/utils/mockData';

export const metadata: Metadata = {
  title: 'Dental Services',
  description: 'Explore SmileCare\'s full range of dental services: cosmetic dentistry, implants, teeth whitening, orthodontics, root canals, pediatric care, and emergency dentistry.',
};

export default function ServicesPage() {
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
        aria-label="Services Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>Our Dental Services</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Premium Treatments Tailored to Your Unique Smile Goals
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding" aria-label="Service Catalog">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2.5rem' }}>
            {servicesData.map((svc) => (
              <article
                key={svc.id}
                className="premium-card"
                style={{ padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                aria-labelledby={`svc-title-${svc.id}`}
              >
                {/* Service Image */}
                <div style={{ position: 'relative', width: '100%', height: '220px', flexShrink: 0 }}>
                  <Image
                    src={svc.image}
                    alt={`${svc.name} treatment`}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Overlay price badge */}
                  {svc.priceRange && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(255,255,255,0.9)',
                        color: 'var(--secondary)',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {svc.priceRange}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flexGrow: 1 }}>
                  <h2 id={`svc-title-${svc.id}`} style={{ fontSize: '1.4rem', color: 'var(--secondary)' }}>
                    {svc.name}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    {svc.description}
                  </p>

                  {/* Duration & Price */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      borderTop: '1px solid var(--border)',
                      paddingTop: '1rem',
                      marginTop: 'auto',
                      fontSize: '0.875rem',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}>
                      <FaClock style={{ color: 'var(--primary)' }} aria-hidden="true" />
                      {svc.duration}
                    </span>
                    {svc.priceRange && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}>
                        <FaDollarSign style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        {svc.priceRange}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <Link
                    href={`/appointment?treatment=${svc.id}`}
                    style={{
                      background: 'var(--primary)',
                      color: 'white',
                      padding: '0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      textAlign: 'center',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      marginTop: '0.25rem',
                    }}
                    aria-label={`Book a ${svc.name} appointment`}
                  >
                    Book This Treatment
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Callout Banner */}
      <section
        style={{
          background: 'var(--secondary)',
          color: 'white',
          padding: '4rem 0',
          textAlign: 'center',
        }}
        aria-label="Emergency Availability Banner"
      >
        <div className="container" style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800 }}>Need Emergency Dental Care?</h2>
          <p style={{ color: '#CBD5E1', marginTop: '1rem', lineHeight: 1.7, fontSize: '1rem' }}>
            SmileCare provides 24/7 emergency appointments for acute dental pain, knocked-out teeth, dental abscesses, and broken restorations.
          </p>
          <a
            href="tel:+914423456789"
            style={{
              display: 'inline-block',
              marginTop: '2rem',
              background: 'var(--danger)',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: 'var(--border-radius-sm)',
              fontWeight: 700,
              boxShadow: '0 4px 14px rgba(239,68,68,0.4)',
            }}
          >
            Call Emergency Hotline Now
          </a>
        </div>
      </section>
    </>
  );
}
