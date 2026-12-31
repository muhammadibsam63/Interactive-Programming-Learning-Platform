import Link from 'next/link';
export const metadata = { title: 'Lost in Space' };
export default function NotFound() {
  return (
    <div className="wrap section center" style={{ paddingTop: 200 }}>
      <p className="mono" style={{ fontSize: 90, fontWeight: 700, lineHeight: 1 }}><span className="grad-text">404</span></p>
      <h1 className="h-lg mt-s">This sector does not exist.</h1>
      <p className="lead" style={{ margin: '16px auto 30px' }}>The page you are looking for drifted beyond the known universe.</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/" className="btn btn-primary">Return to the Universe</Link>
        <Link href="/courses" className="btn btn-ghost">Explore Courses</Link>
      </div>
    </div>
  );
}
