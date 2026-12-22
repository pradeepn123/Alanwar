import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="empty-state">
          <Icon name="compass" />
          <h1>Page not found</h1>
          <p>This page doesn&apos;t exist or has moved.</p>
          <Link href="/packages" className="btn btn-primary">View all packages</Link>
        </div>
      </div>
    </main>
  );
}
