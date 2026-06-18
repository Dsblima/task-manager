import { Link } from 'react-router-dom';
import { appConfig } from '../../config';

export function LandingPage(): JSX.Element {
  return (
    <div className="landing">
      <section className="hero">
        <p className="eyebrow">Open source task management</p>
        <h1>{appConfig.name}</h1>
        <p className="hero__lead">{appConfig.description}</p>
        <div className="hero__actions">
          <Link to="/auth" className="button button--primary">
            Get started
          </Link>
          <Link to="/dashboard" className="button button--secondary">
            Open dashboard
          </Link>
        </div>
      </section>
      <section className="feature-grid">
        <article className="panel">
          <h2>Kanban workflow</h2>
          <p>Track work across a Jira-inspired board with clear status changes.</p>
        </article>
        <article className="panel">
          <h2>Centralized config</h2>
          <p>Branding, SEO, and theme tokens stay in the config layer only.</p>
        </article>
        <article className="panel">
          <h2>Static-friendly frontend</h2>
          <p>The UI can be shipped independently to common static hosting providers.</p>
        </article>
      </section>
    </div>
  );
}
