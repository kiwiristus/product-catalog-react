import { useEffect, useState } from 'react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductModal({ product, onClose }) {
  const [qty, setQty] = useState(1);
  const { addToCart, items } = useCart();
  const { addToast } = useToast();

  const cartItem = items.find(i => i.id === product?.id);
  const inCart = !!cartItem;

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    addToast(`${qty}× "${product.title.slice(0, 24)}…" ditambahkan`);
    onClose();
  };

  const categoryLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">

        {/* Close */}
        <button style={styles.closeBtn} onClick={onClose} aria-label="Tutup modal">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div style={styles.layout}>
          {/* Image panel */}
          <div style={styles.imgPanel}>
            <img src={product.image} alt={product.title} style={styles.img} />
          </div>

          {/* Info panel */}
          <div style={styles.infoPanel}>
            <p style={styles.categoryTag}>{categoryLabel}</p>
            <h2 style={styles.title}>{product.title}</h2>

            <div style={styles.ratingRow}>
              <StarRating rate={product.rating.rate} count={product.rating.count} size={14} />
            </div>

            <p style={styles.price}>${product.price.toFixed(2)}</p>

            <div style={styles.divider} />

            <p style={styles.description}>{product.description}</p>

            <div style={styles.divider} />

            {/* Qty selector */}
            <div style={styles.qtySection}>
              <span style={styles.qtyLabel}>Jumlah</span>
              <div style={styles.qtyControl}>
                <button style={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span style={styles.qtyNum}>{qty}</span>
                <button style={styles.qtyBtn} onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            <button style={styles.addBtn} onClick={handleAdd}>
              {inCart ? `Tambah lagi (${cartItem.qty} di keranjang)` : 'Tambahkan ke Keranjang'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </button>

            {/* Meta */}
            <p style={styles.meta}>ID Produk: #{product.id} · Stok tersedia</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(26,23,20,.5)',
    backdropFilter: 'blur(4px)',
    zIndex: 300,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '20px',
  },
  modal: {
    position: 'relative',
    background: 'var(--white)',
    borderRadius: 'var(--radius-lg)',
    width: '100%', maxWidth: '860px',
    maxHeight: '90vh',
    overflowY: 'auto',
    animation: 'modalIn .3s ease forwards',
    boxShadow: 'var(--shadow-lg)',
  },
  closeBtn: {
    position: 'absolute', top: '20px', right: '20px', zIndex: 1,
    background: 'var(--cream)', border: 'none',
    borderRadius: '50%',
    width: '36px', height: '36px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', color: 'var(--ink-muted)',
    transition: 'background var(--transition)',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: '500px',
    '@media(max-width: 600px)': { gridTemplateColumns: '1fr' },
  },
  imgPanel: {
    background: 'var(--cream)',
    borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px',
    minHeight: '340px',
  },
  img: {
    maxWidth: '280px', maxHeight: '280px',
    objectFit: 'contain',
    width: '100%',
  },
  infoPanel: {
    padding: '40px 36px',
    display: 'flex', flexDirection: 'column', gap: '16px',
  },
  categoryTag: {
    fontSize: '10px', fontWeight: 500,
    letterSpacing: '2px', textTransform: 'uppercase',
    color: 'var(--gold)',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '26px', fontWeight: 500, lineHeight: 1.3,
    color: 'var(--ink)',
  },
  ratingRow: { display: 'flex' },
  price: {
    fontFamily: 'var(--font-display)',
    fontSize: '36px', fontWeight: 300,
    color: 'var(--ink)',
    letterSpacing: '-1px',
  },
  divider: {
    height: '1px',
    background: 'var(--cream-dark)',
    margin: '0',
  },
  description: {
    fontSize: '13.5px', lineHeight: 1.7,
    color: 'var(--ink-muted)',
  },
  qtySection: {
    display: 'flex', alignItems: 'center', gap: '16px',
  },
  qtyLabel: {
    fontSize: '11px', fontWeight: 500,
    letterSpacing: '2px', textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  qtyControl: {
    display: 'flex', alignItems: 'center',
    border: '1px solid var(--cream-dark)',
    borderRadius: 'var(--radius-sm)',
    overflow: 'hidden',
  },
  qtyBtn: {
    width: '36px', height: '36px',
    background: 'none', border: 'none',
    fontSize: '18px', color: 'var(--ink)',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background var(--transition)',
  },
  qtyNum: {
    minWidth: '40px', textAlign: 'center',
    fontSize: '15px', fontWeight: 500,
    borderLeft: '1px solid var(--cream-dark)',
    borderRight: '1px solid var(--cream-dark)',
    lineHeight: '36px',
  },
  addBtn: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
    padding: '14px 24px',
    background: 'var(--ink)', color: '#fff',
    border: 'none', borderRadius: 'var(--radius-sm)',
    fontSize: '12px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase',
    cursor: 'pointer',
    transition: 'background var(--transition)',
    marginTop: 'auto',
  },
  meta: {
    fontSize: '11px', color: 'var(--ink-faint)',
    letterSpacing: '.5px',
  },
};
