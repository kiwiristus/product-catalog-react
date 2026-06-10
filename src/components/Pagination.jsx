export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = getPagesArray(page, totalPages);

  return (
    <nav style={styles.nav} aria-label="Pagination">
      <button
        style={{ ...styles.btn, opacity: page <= 1 ? .35 : 1 }}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Halaman sebelumnya"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} style={styles.ellipsis}>…</span>
        ) : (
          <button
            key={p}
            style={{
              ...styles.btn,
              ...(p === page ? styles.active : {}),
            }}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        style={{ ...styles.btn, opacity: page >= totalPages ? .35 : 1 }}
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Halaman berikutnya"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </nav>
  );
}

function getPagesArray(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '…', total];
  if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '…', current - 1, current, current + 1, '…', total];
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: '6px', padding: '40px 0',
  },
  btn: {
    minWidth: '38px', height: '38px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'var(--white)', border: '1px solid var(--cream-dark)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px', color: 'var(--ink)',
    cursor: 'pointer',
    transition: 'all var(--transition)',
    padding: '0 10px',
  },
  active: {
    background: 'var(--ink)', color: '#fff',
    border: '1px solid var(--ink)',
  },
  ellipsis: {
    padding: '0 4px', color: 'var(--ink-faint)',
    fontSize: '13px', userSelect: 'none',
  },
};
