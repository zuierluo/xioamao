import React from 'react';

/* ------------------------------------------------------------------ */
/*  Lightbox overlay — full-screen image viewer with nav & keyboard   */
/* ------------------------------------------------------------------ */

interface LightboxProps {
  src: string;
  alt: string;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const CatLightbox: React.FC<LightboxProps> = ({ src, alt, currentIndex, totalCount, onClose, onPrev, onNext }) => {
  const hasNav = totalCount > 1;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'lightbox-fade-in 0.2s ease',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-label="图片查看"
      aria-modal="true"
    >
      {/* Close */}
      <LightboxBtn
        label="关闭"
        top={24}
        right={24}
        onClick={onClose}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </LightboxBtn>

      {/* Prev */}
      {hasNav && (
        <LightboxBtn
          label="上一张"
          left={16}
          top="50%"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          style={{ transform: 'translateY(-50%)' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </LightboxBtn>
      )}

      {/* Next */}
      {hasNav && (
        <LightboxBtn
          label="下一张"
          right={16}
          top="50%"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          style={{ transform: 'translateY(-50%)' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </LightboxBtn>
      )}

      {/* Image */}
      <div style={{
        maxWidth: '85vw', maxHeight: '85vh',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        animation: 'lightbox-scale-in 0.25s ease',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      }}>
        <img
          src={src}
          alt={alt}
          style={{ display: 'block', width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain' }}
        />
      </div>

      {/* Counter */}
      <div style={{
        position: 'absolute', bottom: 'var(--space-6)', left: '50%', transform: 'translateX(-50%)',
        color: '#FFFFFF', fontSize: 'var(--text-sm)',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', padding: 'var(--space-1) var(--space-4)', borderRadius: 'var(--radius-full)',
      }}>
        {currentIndex + 1} / {totalCount}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Lightbox icon button (circular, semi-transparent)                 */
/* ------------------------------------------------------------------ */

interface LightboxBtnProps {
  label: string;
  onClick: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  style?: React.CSSProperties;
}

const LightboxBtn: React.FC<LightboxBtnProps> = ({ label, onClick, children, top, left, right, style }) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        position: 'absolute',
        top, left, right,
        width: 48, height: 48,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: hovered ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.5)',
        color: '#FFFFFF', border: 'none',
        borderRadius: 'var(--radius-full)',
        cursor: 'pointer', zIndex: 10000,
        transition: 'background-color var(--transition-fast)',
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
};

export default CatLightbox;
