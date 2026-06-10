import { useCart } from '../context/CartContext';

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, increment, decrement, totalItems, totalPrice } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          ...styles.overlay,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      />

      {/* Drawer */}
      <aside style={{
        ...styles.drawer,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
      }}>
        <div style={styles.drawerHeader}>
          <div>
            <h2 style={styles.drawerTitle}>Keranjang</h2>
            <p style={styles.drawerSub}>{totalItems} item</p>
          </div>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Tutup keranjang">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div style={styles.drawerBody}>
          {items.length === 0 ? (
            <div style={styles.empty}>
              <span style={styles.emptyIcon}>◈</span>
              <p style={styles.emptyText}>Keranjang masih kosong</p>
              <p style={styles.emptyHint}>Mulai tambahkan produk favoritmu</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <img src={item.image} alt={item.title} style={styles.itemImg} />
                <div style={styles.itemInfo}>
                  <p style={styles.itemTitle}>{item.title}</p>
                  <p style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</p>
                  <div style={styles.qtyRow}>
                    <button style={styles.qtyBtn} onClick={() => decrement(item.id)}>−</button>
                    <span style={styles.qtyNum}>{item.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => increment(item.id)}>+</button>
                    <button style={styles.removeBtn} onClick={() => removeItem(item.id)}>Hapus</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={styles.drawerFooter}>
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total</span>
              <span style={styles.totalValue}>${totalPrice.toFixed(2)}</span>
            </div>
            <button style={styles.checkoutBtn}>
              Checkout
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(26,23,20,.4)',
    backdropFilter: 'blur(2px)',
    zIndex: 200,
    transition: 'opacity var(--transition-slow)',
  },
  drawer: {
    position: 'fixed', top: 0, right: 0, bottom: 0,
    width: 'min(420px, 100vw)',
    background: 'var(--white)',
    zIndex: 201,
    display: 'flex', flexDirection: 'column',
    transition: 'transform var(--transition-slow)',
    boxShadow: '-8px 0 48px rgba(26,23,20,.12)',
  },
  drawerHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '24px 28px',
    borderBottom: '1px solid var(--cream-dark)',
  },
  drawerTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '26px', fontWeight: 500,
    color: 'var(--ink)', letterSpacing: '.5px',
  },
  drawerSub: {
    fontSize: '12px', color: 'var(--ink-faint)',
    letterSpacing: '1px', textTransform: 'uppercase', marginTop: '2px',
  },
  closeBtn: {
    background: 'none', border: 'none',
    color: 'var(--ink-muted)', padding: '4px',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center',
  },
  drawerBody: {
    flex: 1, overflowY: 'auto',
    padding: '20px 28px',
    display: 'flex', flexDirection: 'column', gap: '20px',
  },
  empty: {
    flex: 1, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '60px 20px', gap: '12px',
  },
  emptyIcon: { fontSize: '36px', color: 'var(--gold)', opacity: .5 },
  emptyText: {
    fontFamily: 'var(--font-display)', fontSize: '20px',
    color: 'var(--ink-muted)', fontWeight: 400,
  },
  emptyHint: { fontSize: '13px', color: 'var(--ink-faint)' },
  cartItem: {
    display: 'flex', gap: '16px',
    paddingBottom: '20px',
    borderBottom: '1px solid var(--cream-dark)',
  },
  itemImg: {
    width: '72px', height: '72px',
    objectFit: 'contain',
    background: 'var(--cream)',
    borderRadius: 'var(--radius-sm)',
    padding: '6px', flexShrink: 0,
  },
  itemInfo: { flex: 1, minWidth: 0 },
  itemTitle: {
    fontSize: '13px', lineHeight: 1.4,
    color: 'var(--ink)',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    marginBottom: '6px',
  },
  itemPrice: {
    fontFamily: 'var(--font-display)',
    fontSize: '17px', fontWeight: 500, color: 'var(--gold)',
    marginBottom: '10px',
  },
  qtyRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  qtyBtn: {
    width: '26px', height: '26px',
    background: 'var(--cream-dark)', border: 'none',
    borderRadius: 'var(--radius-sm)',
    fontSize: '16px', lineHeight: 1,
    color: 'var(--ink)', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  qtyNum: {
    fontSize: '14px', fontWeight: 500,
    minWidth: '24px', textAlign: 'center',
  },
  removeBtn: {
    background: 'none', border: 'none',
    fontSize: '11px', color: 'var(--ink-faint)',
    letterSpacing: '.5px',
    cursor: 'pointer', marginLeft: 'auto',
    textDecoration: 'underline',
  },
  drawerFooter: {
    padding: '24px 28px',
    borderTop: '1px solid var(--cream-dark)',
    background: 'var(--white)',
  },
  totalRow: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'baseline', marginBottom: '20px',
  },
  totalLabel: {
    fontSize: '11px', fontWeight: 500,
    letterSpacing: '2px', textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  totalValue: {
    fontFamily: 'var(--font-display)',
    fontSize: '28px', fontWeight: 500, color: 'var(--ink)',
  },
  checkoutBtn: {
    width: '100%',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
    padding: '14px',
    background: 'var(--ink)', color: '#fff',
    border: 'none', borderRadius: 'var(--radius-sm)',
    fontSize: '12px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase',
    cursor: 'pointer',
    transition: 'background var(--transition)',
  },
};
