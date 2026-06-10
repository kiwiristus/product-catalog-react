import { useState } from 'react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product, onViewDetail, animDelay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    addToast(`"${product.title.slice(0, 28)}…" ditambahkan ke keranjang`);
  };

  const categoryLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <article
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        animation: `fadeIn .5s ease ${animDelay}ms both`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onViewDetail(product)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onViewDetail(product)}
      aria-label={`Lihat detail ${product.title}`}
    >
      {/* Image */}
      <div style={styles.imgWrap}>
        {!imgLoaded && <div style={styles.imgSkeleton} />}
        <img
          src={product.image}
          alt={product.title}
          style={{
            ...styles.img,
            opacity: imgLoaded ? 1 : 0,
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />
        <span style={styles.categoryTag}>{categoryLabel}</span>
      </div>

      {/* Body */}
      <div style={styles.body}>
        <p style={styles.title}>{product.title}</p>
        <div style={styles.ratingRow}>
          <StarRating rate={product.rating.rate} count={product.rating.count} />
        </div>
        <div style={styles.footer}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <button
            style={{
              ...styles.addBtn,
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            }}
            onClick={handleAddToCart}
            aria-label={`Tambah ${product.title} ke keranjang`}
          >
            + Keranjang
          </button>
        </div>
      </div>
    </article>
  );
}

const styles = {
  card: {
    background: 'var(--white)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform var(--transition), box-shadow var(--transition)',
    display: 'flex', flexDirection: 'column',
  },
  imgWrap: {
    position: 'relative',
    aspectRatio: '1 / 1',
    overflow: 'hidden',
    background: 'var(--cream)',
  },
  imgSkeleton: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(90deg, var(--cream) 25%, var(--cream-dark) 50%, var(--cream) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
  },
  img: {
    width: '100%', height: '100%',
    objectFit: 'contain',
    padding: '16px',
    transition: 'transform .4s ease, opacity .3s ease',
  },
  categoryTag: {
    position: 'absolute', top: '12px', left: '12px',
    background: 'rgba(245,240,232,.88)',
    backdropFilter: 'blur(6px)',
    color: 'var(--ink-muted)',
    fontSize: '9px', fontWeight: 500,
    letterSpacing: '1.5px', textTransform: 'uppercase',
    padding: '4px 8px',
    borderRadius: '20px',
    border: '1px solid rgba(184,146,74,.2)',
  },
  body: {
    padding: '16px 18px 18px',
    display: 'flex', flexDirection: 'column', gap: '8px',
    flex: 1,
  },
  title: {
    fontSize: '13.5px', lineHeight: 1.4,
    color: 'var(--ink)', fontWeight: 400,
    display: '-webkit-box',
    WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    flex: 1,
  },
  ratingRow: { display: 'flex', alignItems: 'center' },
  footer: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', marginTop: '4px',
  },
  price: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px', fontWeight: 500,
    color: 'var(--gold)',
  },
  addBtn: {
    background: 'var(--ink)', color: '#fff',
    border: 'none', borderRadius: 'var(--radius-sm)',
    padding: '7px 12px',
    fontSize: '11px', fontWeight: 500, letterSpacing: '1px',
    cursor: 'pointer',
    transition: 'opacity var(--transition), transform var(--transition), background var(--transition)',
  },
};
