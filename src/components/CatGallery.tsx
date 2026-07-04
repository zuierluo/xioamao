import React from 'react';
import GalleryImage from './GalleryImage';
import CatLightbox from './CatLightbox';
import { generateAllCats, type CatItem } from './catPresets';

/* ------------------------------------------------------------------ */
/*  Keyframe animations (injected via <style> for React island compat) */
/* ------------------------------------------------------------------ */

const INLINE_KEYFRAMES = `
@keyframes skeleton-shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes lightbox-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes lightbox-scale-in {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
`;

const GRID_STYLE: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 'var(--space-4)',
  width: '100%',
};

/* ------------------------------------------------------------------ */
/*  CatGallery component                                              */
/* ------------------------------------------------------------------ */

const CatGallery: React.FC = () => {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);

  const catData: CatItem[] = React.useMemo(() => generateAllCats(), []);

  // Simulate initial loading
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Lightbox keyboard navigation
  React.useEffect(() => {
    if (selectedIndex === null) return;

    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          setSelectedIndex(null);
          break;
        case 'ArrowLeft':
          setSelectedIndex((prev) =>
            prev !== null ? (prev - 1 + catData.length) % catData.length : null,
          );
          break;
        case 'ArrowRight':
          setSelectedIndex((prev) =>
            prev !== null ? (prev + 1) % catData.length : null,
          );
          break;
      }
    };

    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, catData.length]);

  /* ---- Render helpers ---- */

  const renderSkeleton = () => (
    <div style={GRID_STYLE} className="gallery-grid">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          style={{
            borderRadius: 'var(--radius-lg)',
            minHeight: i % 3 === 0 ? 280 : i % 3 === 1 ? 220 : 250,
            background: 'linear-gradient(90deg, var(--color-bg-alt) 25%, var(--color-bg-card) 50%, var(--color-bg-alt) 75%)',
            backgroundSize: '200% 100%',
            animation: 'skeleton-shimmer 1.5s ease-in-out infinite',
          }}
        />
      ))}
    </div>
  );

  const renderError = () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-16) var(--space-4)', textAlign: 'center' }}>
      <div aria-hidden="true" style={{ marginBottom: 'var(--space-4)' }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-lighter)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
      </div>
      <p style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-base)' }}>
        {error || '图片加载失败，请稍后重试'}
      </p>
      <button
        onClick={() => {
          setError(null);
          setLoading(true);
          setTimeout(() => setLoading(false), 800);
        }}
        style={{
          marginTop: 'var(--space-4)',
          padding: 'var(--space-2) var(--space-6)',
          backgroundColor: 'var(--color-primary)',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--text-sm)',
          cursor: 'pointer',
          transition: 'background-color var(--transition-fast)',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-primary-dark)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-primary)'; }}
      >
        重新加载
      </button>
    </div>
  );

  const renderGallery = () => {
    if (catData.length === 0) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-16) var(--space-4)', color: 'var(--color-text-lighter)', fontSize: 'var(--text-base)' }}>
          暂无照片
        </div>
      );
    }

    return (
      <div style={GRID_STYLE} className="gallery-grid">
        {catData.map((cat) => (
          <GalleryImage
            key={cat.id}
            src={cat.src}
            alt={cat.label}
            onClick={() => setSelectedIndex(cat.id)}
          />
        ))}
      </div>
    );
  };

  /* ---- Main render ---- */

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <style>{INLINE_KEYFRAMES}</style>
      <style>{`
        @media (max-width: 768px) { .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .gallery-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      {loading && renderSkeleton()}
      {!loading && error && renderError()}
      {!loading && !error && renderGallery()}

      {selectedIndex !== null && (
        <CatLightbox
          src={catData[selectedIndex].src}
          alt={catData[selectedIndex].label}
          currentIndex={selectedIndex}
          totalCount={catData.length}
          onClose={() => setSelectedIndex(null)}
          onPrev={() => setSelectedIndex((selectedIndex - 1 + catData.length) % catData.length)}
          onNext={() => setSelectedIndex((selectedIndex + 1) % catData.length)}
        />
      )}
    </div>
  );
};

export default CatGallery;
