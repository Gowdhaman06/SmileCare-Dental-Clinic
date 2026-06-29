'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import MapEmbed from '@/components/MapEmbed/MapEmbed';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const openingHours = [
  { day: 'Monday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Tuesday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Thursday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Friday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', hours: 'CLOSED' },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    reset();
  };

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1.1rem',
    fontFamily: 'inherit',
    fontSize: '0.95rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--border-radius-sm)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const labelStyle = { display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--secondary)', marginBottom: '0.4rem' };
  const errorStyle = { color: 'var(--danger)', fontSize: '0.78rem', marginTop: '0.3rem' };

  return (
    <>
      {/* Page Header */}
      <section
        style={{ background: 'linear-gradient(to right, #0F4C81, #1E88E5)', padding: '4rem 0', textAlign: 'center' }}
        aria-label="Contact Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>Contact SmileCare</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            We&apos;re here to answer your questions and schedule your visit
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Contact Information">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
            {[
              {
                icon: <FaMapMarkerAlt />,
                title: 'Our Location',
                lines: ['42 Anna Salai, T. Nagar', 'Chennai, Tamil Nadu 600017'],
                link: { href: 'https://maps.google.com/?q=T.+Nagar+Chennai+Tamil+Nadu+600017', label: 'Get Directions' },
              },
              {
                icon: <FaPhoneAlt />,
                title: 'Call Us',
                lines: ['+91 44 2345 6789', 'Emergency: Available 24/7'],
                link: { href: 'tel:+914423456789', label: 'Call Now' },
              },
              {
                icon: <FaEnvelope />,
                title: 'Email Us',
                lines: ['info@smilecaredental.com', 'appointments@smilecaredental.com'],
                link: { href: 'mailto:info@smilecaredental.com', label: 'Send Email' },
              },
              {
                icon: <FaClock />,
                title: 'Opening Hours',
                lines: ['Mon–Fri: 9:00 AM – 6:00 PM', 'Saturday: 9:00 AM – 2:00 PM', 'Sunday: Closed'],
                link: null,
              },
            ].map(({ icon, title, lines, link }) => (
              <div key={title} className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center', alignItems: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                  {icon}
                </div>
                <h2 style={{ fontSize: '1.15rem', color: 'var(--secondary)' }}>{title}</h2>
                <div>
                  {lines.map((line, i) => (
                    <p key={i} style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>{line}</p>
                  ))}
                </div>
                {link && (
                  <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                    style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', borderBottom: '2px solid var(--primary)', paddingBottom: '2px' }}>
                    {link.label} &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* 2-column: Map + Form */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', alignItems: 'start' }}>
            {/* Map & Hours */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <MapEmbed />

              {/* Opening Hours Table */}
              <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: 'var(--border-radius)', padding: '1.5rem', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--secondary)', marginBottom: '1rem', fontWeight: 700 }}>Opening Hours</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {openingHours.map(({ day, hours }) => {
                    const isToday = day === today;
                    return (
                      <li key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '0.4rem 0.75rem', borderRadius: '6px', background: isToday ? 'var(--primary-light)' : 'transparent', fontWeight: isToday ? 700 : 400 }}>
                        <span style={{ color: isToday ? 'var(--primary)' : 'var(--foreground)' }}>{day}</span>
                        <span style={{ color: hours === 'CLOSED' ? 'var(--danger)' : isToday ? 'var(--primary)' : 'var(--text-muted)' }}>{hours}</span>
                      </li>
                    );
                  })}
                </ul>
                <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, marginTop: '1rem', textAlign: 'center' }}>
                  ✅ Emergency line available 24/7
                </p>
              </div>

              {/* Social Media */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                {[
                  { href: 'https://facebook.com', icon: <FaFacebookF />, label: 'Facebook' },
                  { href: 'https://instagram.com', icon: <FaInstagram />, label: 'Instagram' },
                  { href: 'https://twitter.com', icon: <FaTwitter />, label: 'Twitter' },
                  { href: 'https://wa.me/914423456789', icon: <FaWhatsapp />, label: 'WhatsApp' },
                ].map(({ href, icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit our ${label} page`}
                    style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', transition: 'all 0.2s ease' }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-lg)', padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <FaCheckCircle style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>Message Sent!</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.6 }}>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} style={{ marginTop: '1.5rem', background: 'var(--primary)', color: 'white', padding: '0.75rem 2rem', borderRadius: 'var(--border-radius-sm)', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--secondary)', marginBottom: '1.5rem', fontWeight: 700 }}>Send Us a Message</h2>
                    <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} aria-label="Contact Form">
                      <div>
                        <label htmlFor="contact-name" style={labelStyle}>Full Name *</label>
                        <input id="contact-name" type="text" style={inputStyle} placeholder="Your full name" aria-required="true" aria-invalid={!!errors.name} {...register('name')} />
                        {errors.name && <p role="alert" style={errorStyle}>{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" style={labelStyle}>Email Address *</label>
                        <input id="contact-email" type="email" style={inputStyle} placeholder="you@email.com" aria-required="true" aria-invalid={!!errors.email} {...register('email')} />
                        {errors.email && <p role="alert" style={errorStyle}>{errors.email.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-phone" style={labelStyle}>Phone Number (Optional)</label>
                        <input id="contact-phone" type="tel" style={inputStyle} placeholder="+91 44 2345 6789" {...register('phone')} />
                      </div>
                      <div>
                        <label htmlFor="contact-subject" style={labelStyle}>Subject *</label>
                        <input id="contact-subject" type="text" style={inputStyle} placeholder="What can we help with?" aria-required="true" aria-invalid={!!errors.subject} {...register('subject')} />
                        {errors.subject && <p role="alert" style={errorStyle}>{errors.subject.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-message" style={labelStyle}>Message *</label>
                        <textarea id="contact-message" rows={5} style={{ ...inputStyle, resize: 'vertical' as const }} placeholder="Write your message here..." aria-required="true" aria-invalid={!!errors.message} {...register('message')} />
                        {errors.message && <p role="alert" style={errorStyle}>{errors.message.message}</p>}
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{ background: isSubmitting ? '#93C5FD' : 'var(--primary)', color: 'white', padding: '1rem', borderRadius: 'var(--border-radius-sm)', fontWeight: 700, fontSize: '1rem', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                        aria-busy={isSubmitting}
                      >
                        {isSubmitting ? (
                          <><span style={{ width: '18px', height: '18px', border: '3px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} /> Sending...</>
                        ) : 'Send Message'}
                      </button>
                    </form>
                  </>
                )}
              </div>

              {/* Emergency CTA below form */}
              <div style={{ marginTop: '1.5rem', background: 'var(--secondary)', borderRadius: 'var(--border-radius)', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p style={{ color: 'white', fontWeight: 700, fontSize: '1.05rem' }}>Dental Emergency?</p>
                  <p style={{ color: '#CBD5E1', fontSize: '0.85rem' }}>Don&apos;t wait — call us immediately for same-day care.</p>
                </div>
                <a href="tel:+914423456789" style={{ background: 'var(--danger)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: 'var(--border-radius-sm)', fontWeight: 700, whiteSpace: 'nowrap' as const, fontSize: '0.95rem' }}>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input:focus, select:focus, textarea:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 3px var(--primary-light) !important;
        }
      `}</style>
    </>
  );
}
