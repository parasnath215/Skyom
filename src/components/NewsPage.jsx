import React from 'react';
import { ArrowLeft, ArrowUpRight, Newspaper } from 'lucide-react';
import ContactSection from './ContactSection.jsx';

export default function NewsPage({ onBack }) {
  const newsItems = [
    {
      title: 'SKYOM Group named ‘Most Reliable Developer of 2026’ at Delhi summit',
      source: 'The Times of India',
      date: 'December 2026',
      badge: 'Press Coverage',
      url: 'https://share.google/fyBCPOpMtIRaxK28v',
      body: 'SKYOM Group was honored with the "Most Reliable Developer of 2026" award at the Leadership Summit in New Delhi, presented to Director Mr. Akash Singh by Union Minister Shri Nitin Gadkari.'
    },
    {
      title: 'Skyom Group Named "Most Trusted Developer of 2026"',
      source: 'National Press',
      date: '2026',
      badge: 'Media Recognition',
      url: 'https://share.google/qA16LyRsXvqcv18pf',
      body: 'Skyom Group received the "Most Trusted Developer of 2026" honor during the Viksit Uttar Pradesh ceremony, presented to Director Mr. Akash Singh by Deputy Chief Minister Shri Keshav Prasad Maurya.'
    }
  ];

  return (
    <div style={{ paddingTop: 'var(--nav-height)', backgroundColor: 'var(--color-bg)' }}>
      {/* Top Breadcrumb Bar */}
      <div style={{ borderBottom: '1px solid var(--color-border)', padding: '1rem 0', background: '#0e0e0e' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button 
            onClick={onBack} 
            className="nav-link" 
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
          <span className="badge-status delivered">Corporate Press & News</span>
        </div>
      </div>

      {/* Header */}
      <section style={{ padding: 'clamp(4rem, 6vw, 6rem) 0 3rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>Press &amp; Media</div>
          <h1 className="section-title">
            In The <span className="accent-serif">News</span>
          </h1>
          <p className="section-desc" style={{ margin: '1rem auto 0' }}>
            Featured national media coverage, honors, and announcements highlighting SKYOM’s commitment to trust and timely delivery.
          </p>
        </div>
      </section>

      {/* News Cards Grid */}
      <section style={{ padding: '2rem 0 clamp(5rem, 8vw, 8rem)' }}>
        <div className="container" style={{ maxWidth: '1050px' }}>
          <div className="news-cards-grid">
            {newsItems.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="news-feature-card"
              >
                <div className="news-card-body">
                  <div className="news-card-meta-row">
                    <span className="badge-status ongoing">
                      <span className="pulse-dot" />
                      {item.badge}
                    </span>
                    <span className="news-card-source">
                      <Newspaper size={13} />
                      <span>{item.source} • {item.date}</span>
                    </span>
                  </div>

                  <h3 className="news-card-title">
                    {item.title}
                  </h3>

                  <p className="news-card-desc">
                    {item.body}
                  </p>

                  <div className="news-card-footer">
                    <span className="news-read-link">
                      <span>Read Full Article</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form at Last */}
      <ContactSection />
    </div>
  );
}
