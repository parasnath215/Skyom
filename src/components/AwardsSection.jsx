import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Award } from 'lucide-react';

export default function AwardsSection() {
  const awards = [
    {
      img: '/assets/Awards/Award-5.webp',
      heading: 'Most Reliable Developer of 2026 — Presented by Shri Nitin Gadkari',
      media: 'Bharat 24 • Leadership Summit',
      presentedBy: 'Shri Nitin Gadkari',
      year: '2026'
    },
    {
      img: '/assets/Awards/Award-4.webp',
      heading: 'Most Trusted Developer of 2026 — Presented by Shri Keshav Prasad Maurya',
      media: 'Bharat 24 • Viksit Uttar Pradesh',
      presentedBy: 'Shri Keshav Prasad Maurya',
      year: '2026'
    },
    {
      img: '/assets/Awards/Award-1.webp',
      heading: 'News18 - 2025 - National Real Estate Leadership Honors',
      media: 'News18',
      presentedBy: 'National Real Estate Leadership Honors',
      year: '2025'
    },
    {
      img: '/assets/Awards/Award-3.webp',
      heading: 'Dainik Jagran China - 2025 - Urban Builders Federation of India',
      media: 'Dainik Jagran China',
      presentedBy: 'Urban Builders Federation of India',
      year: '2025'
    },
    {
      img: '/assets/Awards/Award-2.webp',
      heading: 'Dainik Jagran Australia - 2024 - India Design & Infrastructure Conclave',
      media: 'Dainik Jagran Australia',
      presentedBy: 'India Design & Infrastructure Conclave',
      year: '2024'
    }
  ];

  const getSlidesToShow = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [slidesToShow, setSlidesToShow] = useState(getSlidesToShow);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const maxIndex = Math.max(0, awards.length - slidesToShow);

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getSlidesToShow();
      setSlidesToShow(nextCount);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, awards.length - nextCount)));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [awards.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(nextSlide, 4200);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex, nextSlide]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) {
      setIsPaused(false);
      return;
    }
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const totalPages = maxIndex + 1;

  return (
    <section className="awards-section" id="awards">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <div className="section-tag">Industry Recognition</div>
          <h2 className="section-title">
            Our <span className="accent-serif">Awards & Accolades</span>
          </h2>
          <p className="section-desc" style={{ margin: '1rem auto 0' }}>
            Celebrated by apex real estate bodies and national leadership for architectural visionary design, trustworthiness, and timely handover.
          </p>
        </div>

        <div
          className="awards-carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="awards-carousel-viewport">
            <div
              className="awards-carousel-track"
              style={{
                transform: `translateX(-${(currentIndex * 100) / slidesToShow}%)`
              }}
            >
              {awards.map((award, idx) => (
                <div
                  key={idx}
                  className="awards-carousel-slide"
                  style={{ flex: `0 0 ${100 / slidesToShow}%` }}
                >
                  <div className="award-card" style={{ flexDirection: 'column', height: '100%' }}>
                    <div className="award-card-img-stage">
                      <img
                        src={award.img}
                        alt={award.heading}
                        loading="lazy"
                      />
                    </div>

                    <div className="award-card-meta">
                      <span className="award-card-kicker">
                        <Award size={12} style={{ flexShrink: 0 }} />
                        <span>{award.media} • {award.year}</span>
                      </span>
                      <h4 className="award-card-heading">
                        {award.heading}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Manual Carousel Controls */}
          <div className="awards-carousel-controls">
            <button
              type="button"
              className="awards-nav-btn"
              onClick={prevSlide}
              aria-label="Previous award"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="awards-dots" role="tablist" aria-label="Awards pagination">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === idx}
                  aria-label={`View awards slide ${idx + 1}`}
                  className={`awards-dot ${currentIndex === idx ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="awards-nav-btn"
              onClick={nextSlide}
              aria-label="Next award"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
