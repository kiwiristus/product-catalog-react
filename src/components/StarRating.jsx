export default function StarRating({ rate, count, size = 12 }) {
  const full  = Math.floor(rate);
  const half  = rate % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
      <span style={{ display: 'inline-flex', gap: '1px' }}>
        {Array(full).fill(0).map((_, i) => (
          <Star key={`f${i}`} type="full" size={size} />
        ))}
        {half === 1 && <Star key="h" type="half" size={size} />}
        {Array(empty).fill(0).map((_, i) => (
          <Star key={`e${i}`} type="empty" size={size} />
        ))}
      </span>
      <span style={{
        fontSize: `${size - 1}px`,
        color: 'var(--ink-faint)',
        fontFamily: 'var(--font-body)',
      }}>
        {rate.toFixed(1)} {count !== undefined && `(${count})`}
      </span>
    </span>
  );
}

function Star({ type, size }) {
  const color = type === 'empty' ? 'var(--cream-dark)' : 'var(--gold)';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {type === 'half' ? (
        <>
          <defs>
            <linearGradient id="hg">
              <stop offset="50%" stopColor="var(--gold)" />
              <stop offset="50%" stopColor="var(--cream-dark)" />
            </linearGradient>
          </defs>
          <polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.8 5.8,21 7,14.1 2,9.3 8.9,8.3"
            fill="url(#hg)" />
        </>
      ) : (
        <polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.8 5.8,21 7,14.1 2,9.3 8.9,8.3"
          fill={color} />
      )}
    </svg>
  );
}
