import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section tone-light">
      <div className="container narrow center">
        <p className="eyebrow">404</p>
        <h1 className="h2">Page not found</h1>
        <p className="muted">The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="btn btn-gold">Back to Home</Link>
      </div>
    </section>
  );
}
