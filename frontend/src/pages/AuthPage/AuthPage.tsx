import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/shared/Button';
import { Input } from '../../components/shared/Input';
import { useAuth } from '../../hooks/useAuth';

export function AuthPage(): JSX.Element {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="auth">
      <section className="panel auth__panel">
        <div className="segmented">
          <button type="button" onClick={() => setMode('login')} className={mode === 'login' ? 'is-active' : ''}>
            Sign in
          </button>
          <button type="button" onClick={() => setMode('register')} className={mode === 'register' ? 'is-active' : ''}>
            Register
          </button>
        </div>
        <form
          className="form"
          onSubmit={async (event) => {
            event.preventDefault();
            setError(null);
            try {
              if (mode === 'login') {
                await login(email, password);
              } else {
                await register(name, email, password);
              }
              navigate('/dashboard');
            } catch (error_: unknown) {
              setError(error_ instanceof Error ? error_.message : 'Unable to authenticate');
            }
          }}
        >
          {mode === 'register' ? (
            <label>
              Name
              <Input value={name} onChange={(event) => setName(event.target.value)} />
            </label>
          ) : null}
          <label>
            Email
            <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label>
            Password
            <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <Button type="submit">{mode === 'login' ? 'Sign in' : 'Create account'}</Button>
        </form>
      </section>
    </div>
  );
}

