export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card-inner">
        <div className="skeleton skeleton-image"></div>
        <div className="skeleton-body">
          <div className="skeleton skeleton-line short"></div>
          <div className="skeleton skeleton-line medium" style={{ height: 20, marginBottom: 16 }}></div>
          <div className="skeleton skeleton-table"></div>
          <div className="skeleton skeleton-line long" style={{ height: 60, marginBottom: 16 }}></div>
          <div className="skeleton skeleton-btn"></div>
        </div>
      </div>
    </div>
  );
}
