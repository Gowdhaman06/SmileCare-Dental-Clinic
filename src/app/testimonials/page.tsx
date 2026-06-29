'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa';
import ReviewsCarousel from '@/components/ReviewsCarousel/ReviewsCarousel';
import { reviewsData, galleryData } from '@/utils/mockData';
import { GalleryItem } from '@/types';

const categories = ['All', 'Teeth Whitening', 'Veneers', 'Braces', 'Implants', 'Smile Makeover', 'Root Canal'] as const;
type Category = typeof categories[number];

export default function TestimonialsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [showAfter, setShowAfter] = useState(false);

  const filteredGallery = activeCategory === 'All'
    ? galleryData
    : galleryData.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <section
        style={{
          background: 'linear-gradient(to right, #0F4C81, #1E88E5)',
          padding: '4rem 0',
          textAlign: 'center',
        }}
        aria-label="Testimonials Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>Patient Success Stories</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Real reviews and clinical transformations from our patients
          </p>
        </div>
      </section>

      {/* 1. Reviews Carousel */}
      <section className="section-padding" aria-label="Patient Reviews">
        <div className="container">
          {/* Star summary banner */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {[{ label: 'Google Rating', stars: 4.9, count: '2,300+' }, { label: 'Facebook Rating', stars: 4.8, count: '860+' }, { label: 'Yelp Rating', stars: 4.9, count: '1,100+' }].map(({ label, stars, count }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center', marginBottom: '0.25rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} style={{ color: '#FBBF24', fontSize: '1.25rem' }} aria-hidden="true" />
                  ))}
                </div>
                <p style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '1.3rem' }}>{stars} / 5.0</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{label} &bull; {count} reviews</p>
              </div>
            ))}
          </div>

          <ReviewsCarousel reviews={reviewsData} />
        </div>
      </section>

      {/* 2. Before & After Gallery */}
      <section className="section-padding" style={{ background: 'var(--background-alt)' }} aria-label="Before and After Gallery">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
              Clinical Results
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--secondary)' }}>
              Before &amp; After Transformations
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Browse real patient treatment results filtered by procedure type.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}
            role="tablist"
            aria-label="Filter gallery by treatment"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.6rem 1.25rem',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: activeCategory === cat ? 'var(--primary)' : 'var(--border)',
                  background: activeCategory === cat ? 'var(--primary)' : 'var(--background)',
                  color: activeCategory === cat ? 'white' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredGallery.map((item) => (
              <article
                key={item.id}
                className="premium-card"
                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                onClick={() => { setSelectedImage(item); setShowAfter(false); }}
                aria-label={`View ${item.title}`}
              >
                <div style={{ position: 'relative', height: '240px' }}>
                  <Image
                    src={item.beforeImage}
                    alt={`Before: ${item.title}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span style={{
                    position: 'absolute', top: '1rem', left: '1rem',
                    background: 'rgba(15,23,42,0.8)', color: 'white',
                    padding: '0.3rem 0.75rem', borderRadius: '50px',
                    fontSize: '0.75rem', fontWeight: 700, backdropFilter: 'blur(4px)',
                  }}>
                    BEFORE
                  </span>
                  <span style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    background: 'var(--primary)', color: 'white',
                    padding: '0.3rem 0.75rem', borderRadius: '50px',
                    fontSize: '0.75rem', fontWeight: 700,
                  }}>
                    {item.category}
                  </span>
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontSize: '1rem', color: 'var(--secondary)', fontWeight: 700 }}>{item.title}</h3>
                  {item.description && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.4rem', lineHeight: 1.5 }}>
                      {item.description}
                    </p>
                  )}
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                    Click to compare &rarr;
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.85)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '2rem', backdropFilter: 'blur(8px)',
          }}
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing: ${selectedImage.title}`}
        >
          <div
            style={{
              background: 'var(--background)', borderRadius: 'var(--border-radius-lg)',
              maxWidth: '750px', width: '100%', overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Toggle Before/After */}
            <div style={{ position: 'relative', height: '400px' }}>
              <Image
                src={showAfter ? selectedImage.afterImage : selectedImage.beforeImage}
                alt={showAfter ? `After: ${selectedImage.title}` : `Before: ${selectedImage.title}`}
                fill
                style={{ objectFit: 'cover' }}
                sizes="750px"
              />
              <span style={{
                position: 'absolute', top: '1rem', left: '1rem',
                background: showAfter ? 'var(--accent)' : 'rgba(15,23,42,0.8)',
                color: 'white', padding: '0.4rem 1rem', borderRadius: '50px',
                fontSize: '0.85rem', fontWeight: 700,
              }}>
                {showAfter ? 'AFTER' : 'BEFORE'}
              </span>
            </div>
            <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--secondary)' }}>{selectedImage.title}</h3>
              {selectedImage.description && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{selectedImage.description}</p>
              )}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setShowAfter(!showAfter)}
                  style={{
                    flex: 1, background: 'var(--primary)', color: 'white',
                    padding: '0.75rem', borderRadius: 'var(--border-radius-sm)',
                    fontWeight: 600, border: 'none', cursor: 'pointer',
                  }}
                >
                  {showAfter ? 'Show Before' : 'Show After'}
                </button>
                <button
                  onClick={() => setSelectedImage(null)}
                  style={{
                    flex: 1, background: 'var(--background-alt)', color: 'var(--foreground)',
                    padding: '0.75rem', borderRadius: 'var(--border-radius-sm)',
                    fontWeight: 600, border: '1px solid var(--border)', cursor: 'pointer',
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
