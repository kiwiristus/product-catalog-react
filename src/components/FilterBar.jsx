import useAxios from '../hooks/useAxios';

const SORT_OPTIONS = [
  { value: '',     label: 'Relevansi' },
  { value: 'asc',  label: 'Harga: Termurah' },
  { value: 'desc', label: 'Harga: Termahal' },
  { value: 'rating', label: 'Rating Tertinggi' },
];

export default function FilterBar({ filters, onChange }) {
  const { data: categories } = useAxios('https://fakestoreapi.com/products/categories');

  const set = (key, val) => onChange({ ...filters, [key]: val });

  return (
    <div style={styles.bar}>
      {/* Search */}
      <div style={styles.searchWrap}>
        <svg style={styles.searchIcon} borderRadius='12' width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          placeholder="Cari produk…"
          value={filters.search}
          onChange={e => set('search', e.target.value)}
          style={styles.searchInput}
        />
        {filters.search && (
          <button style={styles.clearBtn} onClick={() => set('search', '')} aria-label="Hapus pencarian">×</button>
        )}
      </div>

      {/* Category */}
      <div style={styles.selectWrap}>
        <select
          value={filters.category}
          onChange={e => set('category', e.target.value)}
          style={styles.select}
        >
          <option value="">Semua Kategori</option>
          {(categories || []).map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <svg style={styles.selectArrow} width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      {/* Sort */}
      <div style={styles.selectWrap}>
        <select
          value={filters.sort}
          onChange={e => set('sort', e.target.value)}
          style={styles.select}
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <svg style={styles.selectArrow} width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      {/* Price range */}
      <div style={styles.priceWrap}>
        <input
          type="number"
          placeholder="Min $"
          value={filters.minPrice}
          onChange={e => set('minPrice', e.target.value)}
          style={{ ...styles.priceInput, borderRight: 'none', borderRadius: 'var(--radius-sm) 0 0 var(--radius-sm)' }}
          min="0"
        />
        <input
          type="number"
          placeholder="Max $"
          value={filters.maxPrice}
          onChange={e => set('maxPrice', e.target.value)}
          style={{ ...styles.priceInput, borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}
          min="0"
        />
      </div>

      {/* Rating filter */}
      <div style={styles.selectWrap}>
        <select
          value={filters.minRating}
          onChange={e => set('minRating', e.target.value)}
          style={styles.select}
        >
          <option value="">Semua Rating</option>
          {[4, 3, 2, 1].map(r => (
            <option key={r} value={r}>★ {r}+ ke atas</option>
          ))}
        </select>
        <svg style={styles.selectArrow} width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      {/* Reset */}
      {hasActiveFilters(filters) && (
        <button
          style={styles.resetBtn}
          onClick={() => onChange({ search: '', category: '', sort: '', minPrice: '', maxPrice: '', minRating: '' })}
        >
          Reset Filter
        </button>
      )}
    </div>
  );
}

function hasActiveFilters(f) {
  return f.search || f.category || f.sort || f.minPrice || f.maxPrice || f.minRating;
}

const styles = {
  bar: {
    display: 'flex', flexWrap: 'wrap', gap: '12px',
    alignItems: 'center',
    padding: '20px 0',
    borderBottom: '1px solid var(--cream-dark)',
    marginBottom: '32px',
  },
  searchWrap: {
    position: 'relative',
    flex: '1 1 220px', minWidth: '180px',
  },
  searchIcon: {
    position: 'absolute', left: '12px', top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-faint)', pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '10px 36px 10px 36px',
    background: 'var(--white)',
    border: '1px solid var(--cream-dark)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '14px', color: 'var(--ink)',
    outline: 'none',
    transition: 'border-color var(--transition)',
  },
  clearBtn: {
    position: 'absolute', right: '10px', top: '50%',
    transform: 'translateY(-50%)',
    background: 'none', border: 'none',
    color: 'var(--ink-faint)', fontSize: '18px',
    cursor: 'pointer', lineHeight: 1,
    padding: '0 2px',
  },
  selectWrap: {
    position: 'relative',
    flex: '0 1 160px', minWidth: '130px',
  },
  select: {
    width: '100%', appearance: 'none',
    padding: '10px 32px 10px 12px',
    background: 'var(--white)',
    border: '1px solid var(--cream-dark)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px', color: 'var(--ink)',
    outline: 'none', cursor: 'pointer',
    transition: 'border-color var(--transition)',
  },
  selectArrow: {
    position: 'absolute', right: '10px', top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-faint)', pointerEvents: 'none',
  },
  priceWrap: {
    display: 'flex',
    flex: '0 1 180px',
  },
  priceInput: {
    flex: 1, minWidth: 0,
    padding: '10px 8px',
    background: 'var(--white)',
    border: '1px solid var(--cream-dark)',
    fontSize: '13px', color: 'var(--ink)',
    outline: 'none',
    transition: 'border-color var(--transition)',
    MozAppearance: 'textfield',
  },
  resetBtn: {
    padding: '10px 16px',
    background: 'none',
    border: '1px solid var(--gold)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '12px', fontWeight: 500,
    letterSpacing: '1px', textTransform: 'uppercase',
    color: 'var(--gold)', cursor: 'pointer',
    transition: 'all var(--transition)',
    whiteSpace: 'nowrap',
  },
};
