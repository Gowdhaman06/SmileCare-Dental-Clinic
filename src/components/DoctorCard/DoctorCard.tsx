'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaCalendarAlt, FaLanguage, FaBriefcase, FaTimes } from 'react-icons/fa';
import { Doctor } from '@/types';
import styles from './DoctorCard.module.css';

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
    if (!showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <>
      <article className={styles.card} aria-labelledby={`doc-name-${doctor.id}`}>
        <div className={styles.imageWrapper}>
          <Image
            src={doctor.image}
            alt={`Dr. ${doctor.name}`}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
            className={styles.image}
          />
        </div>

        <div className={styles.info}>
          <span className={styles.specialty}>{doctor.specialty}</span>
          <h3 id={`doc-name-${doctor.id}`} className={styles.name}>
            {doctor.name}
          </h3>
          <p className={styles.qualifications}>{doctor.qualification}</p>

          <p className={styles.bio}>{doctor.bio}</p>

          <div className={styles.metaRow}>
            <span className={styles.experience} aria-label={`${doctor.experience} years of clinical experience`}>
              <FaBriefcase style={{ marginRight: '4px', verticalAlign: 'middle' }} /> {doctor.experience} Yrs Exp
            </span>
            <span className={styles.languages}>
              <FaLanguage style={{ marginRight: '4px', verticalAlign: 'middle' }} /> {doctor.languages.join(', ')}
            </span>
          </div>

          <div className={styles.actions}>
            <button
              onClick={toggleModal}
              className={styles.detailsBtn}
              aria-label={`View complete bio for ${doctor.name}`}
              type="button"
            >
              View Biography
            </button>
            <Link
              href={`/appointment?doctor=${doctor.id}`}
              className={styles.bookLink}
              aria-label={`Book an appointment with ${doctor.name}`}
            >
              <FaCalendarAlt />
            </Link>
          </div>
        </div>
      </article>

      {/* Biography Modal Overlay */}
      {showModal && (
        <div
          className="modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(5px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            animation: 'fadeIn 0.2s ease-out',
          }}
          onClick={toggleModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${doctor.id}`}
        >
          <div
            className="modal-content"
            style={{
              background: 'var(--background)',
              borderRadius: 'var(--border-radius-lg)',
              maxWidth: '650px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              animation: 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              border: '1px solid var(--border)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={toggleModal}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'var(--background-alt)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--foreground)',
                zIndex: 10,
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
              }}
              aria-label="Close dialog"
            >
              <FaTimes />
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr' }}>
              <div style={{ position: 'relative', height: '220px', width: '100%' }}>
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="600px"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    padding: '1.5rem',
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85), transparent)',
                    color: 'white',
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>
                    {doctor.specialty}
                  </span>
                  <h2 id={`modal-title-${doctor.id}`} style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>
                    {doctor.name}
                  </h2>
                </div>
              </div>

              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <h4 style={{ color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Education & Qualifications
                  </h4>
                  <p style={{ color: 'var(--foreground)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    {doctor.qualification}
                  </p>
                </div>

                <div>
                  <h4 style={{ color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Professional Background
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {doctor.bio}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem', fontSize: '0.9rem' }}>
                  <div>
                    <strong>Experience:</strong> {doctor.experience} Years
                  </div>
                  <div>
                    <strong>Languages:</strong> {doctor.languages.join(', ')}
                  </div>
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Link
                    href={`/appointment?doctor=${doctor.id}`}
                    onClick={toggleModal}
                    style={{
                      background: 'var(--primary)',
                      color: 'white',
                      padding: '0.75rem 2rem',
                      borderRadius: 'var(--border-radius-sm)',
                      fontWeight: 600,
                      textAlign: 'center',
                    }}
                  >
                    Schedule Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
