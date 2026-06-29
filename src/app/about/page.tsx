import { Metadata } from 'next';
import Image from 'next/image';
import { FaCheckCircle, FaHeart, FaRibbon, FaFlask, FaEye } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'About Our Clinic',
  description: 'Learn about the SmileCare Clinic story, our values, awards, modern endodontic equipment, and view our dental care facility gallery.',
};

export default function AboutPage() {
  const coreValues = [
    {
      title: 'Uncompromised Integrity',
      desc: 'We recommend treatments that are in your best long-term interest. Clear pricing, honest guidance.',
      icon: <FaCheckCircle />,
    },
    {
      title: 'Patient-First Compassion',
      desc: 'We understand dental anxiety. Every treatment is conducted with a gentle, patient, and caring hand.',
      icon: <FaHeart />,
    },
    {
      title: 'Clinical Excellence',
      desc: 'We participate in continuous education programs to ensure we use the absolute best clinical methods.',
      icon: <FaRibbon />,
    },
    {
      title: 'Technological Innovation',
      desc: 'We continuously invest in top-tier dental imaging, lasers, and digital impression equipment.',
      icon: <FaFlask />,
    },
  ];

  const equipments = [
    {
      name: 'Planmeca 3D CBCT Scanner',
      desc: 'Provides high-definition, low-radiation 3D scans of bone, tooth roots, and nerves for implant precision.',
      image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'WaterLase Dental Laser',
      desc: 'Performs precise, virtually pain-free soft tissue treatments, cutting down healing times and avoiding scalpel use.',
      image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: '3Shape TRIOS Scanner',
      desc: 'Takes fast, accurate digital impressions in seconds. No more messy, uncomfortable gooey molds.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
      alt: 'SmileCare Lobby and Patient Reception desk',
    },
    {
      src: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=600&q=80',
      alt: 'Luxury dental consultation suites',
    },
    {
      src: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80',
      alt: '3D Imaging diagnostic tech center',
    },
    {
      src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
      alt: 'Advanced endodontics and sterilization station',
    },
  ];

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
        aria-label="About Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>About SmileCare</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Defining Excellence in Modern, Patient-Centered Dentistry
          </p>
        </div>
      </section>

      {/* 1. Clinic Story */}
      <section className="section-padding" aria-label="Our Story">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', height: '420px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
                alt="SmileCare dental surgical lounge"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
                Our Heritage
              </span>
              <h2 style={{ fontSize: '2.25rem', color: 'var(--secondary)' }}>Our Journey to Excellence</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                Founded in 2012, SmileCare Dental Clinic started with a single doctor and a clear vision: to establish a dental clinic where patient comfort and leading clinical tech converge. We believed that dental visits shouldn&apos;t be stressful, and that restorations should look indistinguishable from natural teeth.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                Today, our practice houses multiple board-certified specialists covering cosmetic orthodontics, endodontics, implants, and pediatric care. Over the past 14 years, we have proud to have served more than 15,000 satisfied patients in Beverly Hills and surrounding communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision, and Values */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Mission and Values">
        <div className="container">
          {/* Mission & Vision Split */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '5rem' }}>
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--primary)' }}>
              <div style={{ fontSize: '2rem', color: 'var(--primary)' }}>
                <FaEye />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>Our Vision</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                To become the premier model of modern dentistry, recognized globally for combining outstanding patient comfort, dental clinical integrity, and state-of-the-art restorative aesthetics.
              </p>
            </div>
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--accent)' }}>
              <div style={{ fontSize: '2rem', color: 'var(--accent)' }}>
                <FaCheckCircle />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>Our Mission</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                To design beautiful, healthy smiles by providing Ivy-League clinical dental care in a stress-free environment. We aim to inspire confidence, improve oral systemic health, and exceed expectations.
              </p>
            </div>
          </div>

          {/* Core Values Grid */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--secondary)' }}>Our Core Values</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>The ethical guidelines driving every treatment decision we make.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {coreValues.map((val, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--primary)', fontSize: '1.25rem', marginTop: '0.25rem' }}>{val.icon}</div>
                <div>
                  <h4 style={{ color: 'var(--secondary)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{val.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Modern Equipment Showcase */}
      <section className="section-padding" aria-label="Modern Technology">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
              Advanced Clinical Tech
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Equipped with Modern Dental Tech
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              We invest in premium diagnostic and therapeutic equipment to improve treatment precision, eliminate discomfort, and speed up recovery times.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {equipments.map((eq, idx) => (
              <article key={idx} className="premium-card" style={{ padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                  <Image
                    src={eq.image}
                    alt={eq.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>{eq.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>{eq.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clinic Facility Gallery */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Clinic Facility Gallery">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
              Tour Our Facility
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Inside SmileCare Dental Clinic
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Take a virtual walkthrough of our spa-like dental clinic, designed to keep you relaxed and at ease.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  height: '240px',
                  borderRadius: 'var(--border-radius)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow)',
                  border: '1px solid var(--border)',
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 600px) 100vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
