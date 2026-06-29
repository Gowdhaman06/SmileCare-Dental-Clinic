import Link from 'next/link';
import { FaTooth } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 1.5rem',
        gap: '1.5rem',
      }}
    >
      <div style={{ fontSize: '4rem', color: 'var(--primary)' }}>
        <FaTooth aria-hidden="true" />
      </div>
      <h1 style={{ fontSize: '5rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontWeight: 700 }}>
        Page Not Found
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '440px', lineHeight: 1.7, fontSize: '1rem' }}>
        Oops! The page you are looking for doesn&apos;t exist or may have been moved. Let us help you find your way back.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          href="/"
          style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '0.875rem 2rem',
            borderRadius: 'var(--border-radius-sm)',
            fontWeight: 600,
          }}
        >
          Back to Home
        </Link>
        <Link
          href="/appointment"
          style={{
            background: 'var(--background-alt)',
            color: 'var(--secondary)',
            padding: '0.875rem 2rem',
            borderRadius: 'var(--border-radius-sm)',
            fontWeight: 600,
            border: '1px solid var(--border)',
          }}
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
}
