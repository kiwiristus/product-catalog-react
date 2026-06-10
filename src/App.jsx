import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';

export default function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />

          {/* Hero strip */}
          <div style={heroStyle}>
            <p style={heroEyebrow}>Collections 2025</p>
            <h1 style={heroTitle}>Product Catalog</h1>
            <p style={heroSub}>Temukan produk pilihan terbaik, dikurasi dengan selera tinggi</p>
          </div>

          <main style={mainStyle}>
            <ProductGrid />
          </main>

          <footer style={footerStyle}>
            <span style={footerText}>◈ LUXE — Pemrograman Web Praktikum 6</span>
          </footer>
        </div>
      </ToastProvider>
    </CartProvider>
  );
}

const heroStyle = {
  borderBottom: '1px solid var(--cream-dark)',
  padding: '48px 2rem 40px',
  textAlign: 'center',
  background: 'linear-gradient(180deg, var(--cream-dark) 0%, var(--cream) 100%)',
};
const heroEyebrow = {
  fontFamily: 'var(--font-body)',
  fontSize: '10px', fontWeight: 500,
  letterSpacing: '4px', textTransform: 'uppercase',
  color: 'var(--gold)', marginBottom: '12px',
};
const heroTitle = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(36px, 6vw, 64px)',
  fontWeight: 300, letterSpacing: '-1px',
  color: 'var(--ink)', marginBottom: '12px',
  lineHeight: 1,
};
const heroSub = {
  fontFamily: 'var(--font-body)',
  fontSize: '14px', color: 'var(--ink-muted)',
  letterSpacing: '.3px',
};
const mainStyle = {
  flex: 1,
  maxWidth: '1320px', width: '100%',
  margin: '0 auto',
  padding: '0 2rem 4rem',
};
const footerStyle = {
  borderTop: '1px solid var(--cream-dark)',
  padding: '24px 2rem',
  textAlign: 'center',
};
const footerText = {
  fontSize: '11px', color: 'var(--ink-faint)',
  letterSpacing: '2px', textTransform: 'uppercase',
};
