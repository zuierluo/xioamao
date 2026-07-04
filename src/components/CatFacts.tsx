"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { catFacts } from '../data/facts';

export default function CatFacts() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const totalFacts = catFacts.length;

  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % totalFacts);
    setTimeout(() => setIsTransitioning(false), 300);
  }, [isTransitioning, totalFacts]);

  const goToPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + totalFacts) % totalFacts);
    setTimeout(() => setIsTransitioning(false), 300);
  }, [isTransitioning, totalFacts]);

  const goToIndex = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 300);
  }, [isTransitioning, currentIndex]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  }, [goToPrev, goToNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!isAutoPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(goToNext, 5000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isAutoPlaying, goToNext]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const currentFact = catFacts[currentIndex];

  return (
    <section id="facts" className="section" style={styles.section}>
      <style>{`
        @keyframes cat-fact-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .cat-fact-emoji {
          animation: cat-fact-pulse 2s ease-in-out infinite;
        }
      `}</style>
      <div className="container" style={styles.container}>
        <h2 className="section__title" style={styles.title}>猫咪冷知识</h2>
        <p className="section__subtitle" style={styles.subtitle}>每天一个猫咪小知识</p>
        
        <div 
          ref={cardRef}
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="cat-fact-emoji" style={styles.emoji}>🐱</div>
          <div style={styles.factText}>{currentFact}</div>
        </div>
        
        <div style={styles.controls}>
          <button 
            onClick={goToPrev}
            style={styles.navButton}
            aria-label="上一条猫咪知识"
          >
            ←
          </button>
          
          <div style={styles.indicator}>
            {currentIndex + 1} / {totalFacts}
          </div>
          
          <button 
            onClick={goToNext}
            style={styles.navButton}
            aria-label="下一条猫咪知识"
          >
            →
          </button>
        </div>
        
        <div style={styles.dotsContainer}>
          {Array.from({ length: totalFacts }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              style={index === currentIndex ? styles.dotActive : styles.dot}
              aria-label={`跳转到第${index + 1}条猫咪知识`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: 'var(--space-16) 0',
  },
  container: {
    width: '100%',
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: '0 var(--space-6)',
  },
  title: {
    fontSize: 'var(--text-3xl)',
    fontWeight: 'var(--fw-bold)',
    textAlign: 'center',
    marginBottom: 'var(--space-2)',
    color: 'var(--color-text)',
  },
  subtitle: {
    fontSize: 'var(--text-lg)',
    color: 'var(--color-text-light)',
    textAlign: 'center',
    marginBottom: 'var(--space-12)',
  },
  card: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'var(--color-bg-card)',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-md)',
    padding: 'var(--space-8)',
    position: 'relative',
    transition: 'transform 0.3s var(--transition-base), box-shadow 0.3s var(--transition-base)',
    transform: 'translateY(0)',
  },
  emoji: {
    fontSize: '3rem',
    textAlign: 'center',
    marginBottom: 'var(--space-6)',
  },
  factText: {
    fontSize: 'var(--text-xl)',
    textAlign: 'center',
    lineHeight: 'var(--leading-relaxed)',
    color: 'var(--color-text)',
    whiteSpace: 'pre-wrap',
    opacity: 1,
    transition: 'opacity 0.3s var(--transition-base)',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-8)',
    marginTop: 'var(--space-12)',
  },
  navButton: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-bg-card)',
    boxShadow: 'var(--shadow-sm)',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--color-text)',
    cursor: 'pointer',
    transition: 'all 0.3s var(--transition-base)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    fontSize: 'var(--text-base)',
    color: 'var(--color-text-light)',
    fontWeight: 'var(--fw-medium)',
  },
  dotsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    marginTop: 'var(--space-8)',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-border)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s var(--transition-base)',
    opacity: 0.5,
  },
  dotActive: {
    width: '24px',
    height: '10px',
    borderRadius: 'var(--radius-full)',
    backgroundColor: 'var(--color-primary)',
    opacity: 1,
  },
};

