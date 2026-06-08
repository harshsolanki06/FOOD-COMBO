export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div style={{ display: 'flex', height: '100%' }}>
        <div style={{
          width: 200, flexShrink: 0,
          background: 'rgba(255,255,255,0.04)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }} />
        <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ width: '40%', height: 12, borderRadius: 99, background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ width: '70%', height: 20, borderRadius: 99, background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ width: '100%', height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.04)', marginTop: 4 }} />
          <div style={{ width: '100%', height: 60, borderRadius: 12, background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <div style={{ width: 100, height: 36, borderRadius: 99, background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ width: 100, height: 36, borderRadius: 99, background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ width: 80, height: 36, borderRadius: 99, background: 'rgba(255,255,255,0.04)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
