import { useState, useMemo } from 'react';
import useAxios from '../hooks/useAxios';
import FilterBar from './FilterBar';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import Pagination from './Pagination';

const PAGE_SIZE = 8;

const INITIAL_FILTERS = {
  search: '',
  category: '',
  sort: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
};

export default function ProductGrid() {
  const { data: products, loading, error, refetch } = useAxios('https://fakestoreapi.com/products');
  const [filters, setFilters]       = useState(INITIAL_FILTERS);
  const [page, setPage]             = useState(1);
  const [selectedProduct, setSelected] = useState(null);

  // Reset page when filters change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = [...products];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.category) list = list.filter(p => p.category === filters.category);

    // Price range
    if (filters.minPrice !== '') list = list.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice !== '') list = list.filter(p => p.price <= Number(filters.maxPrice));

    // Rating
    if (filters.minRating !== '') list = list.filter(p => p.rating.rate >= Number(filters.minRating));

    // Sort
    if (filters.sort === 'asc')    list.sort((a, b) => a.price - b.price);
    if (filters.sort === 'desc')   list.sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating') list.sort((a, b) => b.rating.rate - a.rating.rate);

    return list;
  }, [products, filters]);

  const totalPages  = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated   = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  /* ── Loading ─────────────────────────────────── */
  if (loading) return <LoadingGrid />;

  /* ── Error ───────────────────────────────────── */
  if (error) return (
    <div style={styles.errorBox}>
      <span style={styles.errorIcon}>◈</span>
      <h3 style={styles.errorTitle}>Gagal memuat produk</h3>
      <p style={styles.errorMsg}>{error}</p>
      <button style={styles.retryBtn} onClick={refetch}>Coba Lagi</button>
    </div>
  );

  return (
    <section>
      <FilterBar filters={filters} onChange={handleFilterChange} />

      {/* Result count */}
      <div style={styles.resultMeta}>
        <span style={styles.resultCount}>
          {filtered.length === 0
            ? 'Tidak ada produk ditemukan'
            : `${filtered.length} produk ditemukan`}
        </span>
        {filtered.length > 0 && (
          <span style={styles.pageInfo}>
            Halaman {page} dari {totalPages}
          </span>
        )}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>◈</span>
          <p style={styles.emptyText}>Tidak ada produk yang cocok</p>
          <p style={styles.emptyHint}>Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}

      {/* Grid */}
      {filtered.length > 0 && (
        <div style={styles.grid}>
          {paginated.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetail={setSelected}
              animDelay={i * 40}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {/* Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

/* ── Loading skeleton ──────────────────────────── */
function LoadingGrid() {
  return (
    <div>
      <div style={{ padding: '20px 0', marginBottom: '32px', borderBottom: '1px solid var(--cream-dark)' }}>
        <div style={{ ...skel, height: '40px', width: '100%', borderRadius: 'var(--radius-sm)' }} />
      </div>
      <div style={styles.grid}>
        {Array(8).fill(0).map((_, i) => (
          <div key={i} style={{ ...skeletonCard, animationDelay: `${i * 80}ms` }}>
            <div style={{ ...skel, aspectRatio: '1/1' }} />
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ ...skel, height: '14px', width: '90%' }} />
              <div style={{ ...skel, height: '14px', width: '65%' }} />
              <div style={{ ...skel, height: '22px', width: '40%', marginTop: '8px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const skel = {
  background: 'linear-gradient(90deg, var(--cream) 25%, var(--cream-dark) 50%, var(--cream) 75%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.5s infinite',
  borderRadius: 'var(--radius-sm)',
};
const skeletonCard = {
  background: 'var(--white)',
  borderRadius: 'var(--radius-md)',
  overflow: 'hidden',
  boxShadow: 'var(--shadow-sm)',
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    '@media(max-width:1100px)': { gridTemplateColumns: 'repeat(3, 1fr)' },
  },
  resultMeta: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: '20px',
  },
  resultCount: {
    fontSize: '12px', color: 'var(--ink-muted)',
    letterSpacing: '.5px',
  },
  pageInfo: {
    fontSize: '12px', color: 'var(--ink-faint)',
  },
  emptyState: {
    textAlign: 'center', padding: '80px 20px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
  },
  emptyIcon: { fontSize: '40px', color: 'var(--gold)', opacity: .4 },
  emptyText: {
    fontFamily: 'var(--font-display)', fontSize: '24px',
    color: 'var(--ink-muted)', fontWeight: 400,
  },
  emptyHint: { fontSize: '14px', color: 'var(--ink-faint)' },
  errorBox: {
    textAlign: 'center', padding: '80px 20px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
  },
  errorIcon: { fontSize: '36px', color: 'var(--error)', opacity: .6 },
  errorTitle: {
    fontFamily: 'var(--font-display)', fontSize: '24px',
    color: 'var(--ink)', fontWeight: 500,
  },
  errorMsg: { fontSize: '14px', color: 'var(--ink-muted)' },
  retryBtn: {
    marginTop: '8px',
    padding: '12px 28px',
    background: 'var(--ink)', color: '#fff',
    border: 'none', borderRadius: 'var(--radius-sm)',
    fontSize: '12px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase',
    cursor: 'pointer',
  },
};
