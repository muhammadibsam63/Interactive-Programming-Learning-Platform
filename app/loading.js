export default function Loading() {
  return <div className="wrap" style={{ paddingTop: 170, paddingBottom: 90 }}>
    <div className="skeleton" style={{ width: 220, height: 16, marginBottom: 20 }} />
    <div className="skeleton" style={{ width: '62%', height: 52, marginBottom: 16 }} />
    <div className="skeleton" style={{ width: '44%', height: 20, marginBottom: 44 }} />
    <div className="grid g3">{[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 220, borderRadius: 18 }} />)}</div>
  </div>;
}
