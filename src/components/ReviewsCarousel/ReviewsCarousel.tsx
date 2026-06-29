'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Review } from '@/types';
import styles from './ReviewsCarousel.module.css';

interface ReviewsCarouselProps {
  reviews: Review[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  const totalReviews = reviews.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalReviews);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!isPaused) {
      autoplayTimer.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isPaused]);

  // Handle keyboard controls
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    }
  };

  if (!reviews || reviews.length === 0) return null;

  return (
    <div
      className={styles.carouselContainer}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Patient Testimonials Carousel"
    >
      <div className={styles.carouselTrackWrapper}>
        <div
          className={styles.carouselTrack}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className={styles.slide}
              aria-hidden={idx !== currentIndex}
              id={`testimonial-slide-${idx}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Testimonial ${idx + 1} of ${totalReviews}`}
            >
              <div className={styles.card}>
                <span className={styles.quoteIcon} aria-hidden="true">
                  &ldquo;
                </span>

                {/* Star rating */}
                <div className={styles.rating} aria-label={`Rating: ${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      style={{ opacity: i < review.rating ? 1 : 0.2 }}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className={styles.text}>
                  &ldquo;{review.review}&rdquo;
                </blockquote>

                {/* Patient Profile */}
                <div className={styles.profileRow}>
                  <Image
                    src={review.image}
                    alt={`Photo of patient ${review.patient}`}
                    width={56}
                    height={56}
                    className={styles.avatar}
                  />
                  <div className={styles.meta}>
                    <cite className={styles.name}>{review.patient}</cite>
                    <span className={styles.treatment}>{review.treatment}</span>
                    <time className={styles.date} dateTime={review.visitDate}>
                      Visited on {new Date(review.visitDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons and Dots */}
      <div className={styles.controls}>
        <button
          className={styles.arrowBtn}
          onClick={prevSlide}
          aria-label="Previous testimonial"
          type="button"
        >
          <FaChevronLeft aria-hidden="true" />
        </button>

        <div className={styles.dots} role="tablist" aria-label="Select testimonial slide">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              role="tab"
              aria-selected={idx === currentIndex}
              aria-controls={`testimonial-slide-${idx}`}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`${styles.dot} ${idx === currentIndex ? styles.dotActive : ''}`}
              onClick={() => setCurrentIndex(idx)}
              type="button"
            />
          ))}
        </div>

        <button
          className={styles.arrowBtn}
          onClick={nextSlide}
          aria-label="Next testimonial"
          type="button"
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
