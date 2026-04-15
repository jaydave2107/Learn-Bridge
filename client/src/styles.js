// Shared inline style objects used across pages.
export const S = {
  // Layout
  page: { maxWidth: 1000, margin: '0 auto', padding: '24px 20px 60px' },
  nav: {
    background: '#fff',
    borderBottom: '1px solid #e5e7eb',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  navBrand: { fontSize: 20, fontWeight: 700, color: '#1a1f36', textDecoration: 'none' },
  navLinks: { display: 'flex', gap: 20 },
  navLink: { color: '#4b5563', textDecoration: 'none', fontSize: 15, fontWeight: 500 },
  navLinkActive: { color: '#2563eb', textDecoration: 'none', fontSize: 15, fontWeight: 600 },

  // Cards
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: 24,
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    marginBottom: 16,
  },
  cardTitle: { margin: 0, fontSize: 20, fontWeight: 600, color: '#1a1f36' },
  cardSub: { color: '#6b7280', marginTop: 4, fontSize: 14 },

  // Hero
  hero: {
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    color: '#fff',
    borderRadius: 12,
    padding: '48px 32px',
    marginBottom: 24,
  },
  heroTitle: { margin: 0, fontSize: 36, fontWeight: 700, lineHeight: 1.2 },
  heroSub: { margin: '12px 0 24px', fontSize: 17, opacity: 0.92, maxWidth: 560 },

  // Buttons
  btn: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    padding: '11px 22px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
  },
  btnLight: {
    background: '#fff',
    color: '#2563eb',
    border: 'none',
    padding: '11px 22px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
  },
  btnOutline: {
    background: 'transparent',
    color: '#2563eb',
    border: '1px solid #2563eb',
    padding: '10px 20px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
  },
  btnDisabled: { background: '#9ca3af', cursor: 'not-allowed' },

  // Grid
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 },

  // Section heading
  section: { fontSize: 22, fontWeight: 700, margin: '32px 0 12px', color: '#1a1f36' },

  // Progress bar
  barOuter: { background: '#e5e7eb', borderRadius: 999, height: 8, overflow: 'hidden', marginTop: 8 },
  barInner: (pct) => ({ background: '#2563eb', height: '100%', width: `${pct}%`, transition: 'width 0.3s' }),

  // Quiz
  opt: (selected, correct, wrong) => ({
    display: 'block',
    padding: '11px 14px',
    marginBottom: 8,
    border: `1px solid ${correct ? '#16a34a' : wrong ? '#dc2626' : selected ? '#2563eb' : '#e5e7eb'}`,
    background: correct ? '#dcfce7' : wrong ? '#fee2e2' : selected ? '#eff6ff' : '#fff',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'all 0.15s',
  }),
  score: { fontSize: 36, fontWeight: 700, color: '#2563eb', textAlign: 'center', margin: '8px 0' },
  scoreSub: { textAlign: 'center', color: '#6b7280', marginBottom: 16 },

  // Pill / badge
  pill: {
    display: 'inline-block',
    background: '#eff6ff',
    color: '#2563eb',
    padding: '3px 10px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    marginLeft: 8,
  },
};
