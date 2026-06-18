import { useAuth } from '../../hooks/useAuth';
import { appConfig } from '../../config';
import { Link } from 'react-router-dom';

export function TopNav(): JSX.Element {
  const { user, logout } = useAuth();

  return (
    <header className="top-nav">
      <div>
        <strong>{appConfig.name}</strong>
      </div>
      <div className="top-nav__actions">
        {user ? (
          <>
            <span className="top-nav__user">{user.name}</span>
            <button type="button" className="button button--secondary" onClick={logout}>
              Sign out
            </button>
          </>
        ) : (
          <Link className="button button--primary" to="/auth">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

