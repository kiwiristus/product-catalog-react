import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

export default function Header() {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header style={styles.header}>
        <div style={styles.inner}>
          {/* Wordmark */}
          <div style={styles.wordmark}>
            <span style={styles.logoMark}>◈</span>
            <span style={styles.logoText}>LUXE</span>
          </div>

          {/* Nav hint */}
          <nav style={styles.nav}>
            <span style={styles.navLabel}>Product Catalog</span>
          </nav>

          {/* Cart button */}
          <button
            style={styles.cartBtn}
            onClick={() => setCartOpen(true)}
            aria-label={`Keranjang, ${totalItems} item`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {totalItems > 0 && (
              <span style={styles.cartBadge}>{totalItems > 99 ? '99+' : totalItems}</span>
            )}
          </button>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}


const styles = {
  header: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'rgba(236, 209, 165, 0.92)',
    backdropFilter: 'blur(12px)',
    borderBottom: '3px solid var(--cream-dark)',
  },
  inner: {
    maxWidth: '1320px', margin: '0 auto',
    padding: '0 2rem',
    height: '64px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  wordmark: {
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  logoMark: {
    color: 'var(--gold)', fontSize: '18px', lineHeight: 1,
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px', fontWeight: 600,
    letterSpacing: '4px',
    color: 'var(--ink)',
  },
  nav: { flex: 1, display: 'flex', justifyContent: 'center' },
  navLabel: {
    fontFamily: 'var(--font-body)',
    fontSize: '11px', fontWeight: 500,
    letterSpacing: '3px', textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  cartBtn: {
    position: 'relative',
    background: 'none', border: 'none',
    color: 'var(--ink)',
    padding: '8px',
    borderRadius: 'var(--radius-sm)',
    display: 'flex', alignItems: 'center',
    transition: 'color var(--transition)',
    cursor: 'pointer',
  },
  cartBadge: {
    position: 'absolute', top: '2px', right: '2px',
    background: 'var(--gold)',
    color: '#fff',
    fontSize: '9px', fontWeight: 600,
    lineHeight: 1,
    minWidth: '16px', height: '16px',
    borderRadius: '8px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '0 3px',
  },
};
