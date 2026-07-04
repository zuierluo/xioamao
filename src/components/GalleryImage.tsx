import React from 'react';

interface GalleryImageProps {
  src: string;
  alt: string;
  onClick: () => void;
  style?: React.CSSProperties;
}

const GalleryImage: React.FC<GalleryImageProps> = ({ src, alt, onClick, style }) => {
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform var(--transition-base), box-shadow var(--transition-base)',
        transform: 'scale(1)',
        boxShadow: 'var(--shadow-sm)',
        backgroundColor: 'var(--color-bg-alt)',
        ...style,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = 'scale(1.03)';
        el.style.boxShadow = 'var(--shadow-md)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = 'scale(1)';
        el.style.boxShadow = 'var(--shadow-sm)';
      }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={alt}
    >
      {/* Skeleton shimmer while loading */}
      {!loaded && !error && (
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 220,
            background: 'linear-gradient(90deg, var(--color-bg-alt) 25%, var(--color-bg-card) 50%, var(--color-bg-alt) 75%)',
            backgroundSize: '200% 100%',
            animation: 'skeleton-shimmer 1.5s ease-in-out infinite',
          }}
        />
      )}

      {/* Error state */}
      {error ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 220,
            padding: 'var(--space-4)',
            color: 'var(--color-text-lighter)',
            fontSize: 'var(--text-sm)',
            textAlign: 'center',
          }}
        >
          图片加载失败
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loaded ? 1 : 0,
            transition: 'opacity var(--transition-base)',
          }}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(true);
            setError(true);
          }}
        />
      )}
    </div>
  );
};

export default GalleryImage;
