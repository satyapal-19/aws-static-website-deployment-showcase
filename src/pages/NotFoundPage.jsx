import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <div className="not-found__orb" aria-hidden="true" />
      <div className="glass-card not-found__card">
        <span className="not-found__code">404</span>
        <h1>Route not found in this cloud region</h1>
        <p>
          The page you requested is not part of this deployment path. Head back to the homepage to continue exploring
          the AWS static website architecture.
        </p>
        <Link className="button" to="/">
          Go Home
        </Link>
      </div>
    </main>
  );
}
