import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '../services/auth.service';
import type { AuthResultDto, UserDto } from '../types/domain';

interface AuthContextValue {
  readonly user: UserDto | null;
  readonly token: string | null;
  readonly loading: boolean;
  readonly login: (email: string, password: string) => Promise<void>;
  readonly register: (name: string, email: string, password: string) => Promise<void>;
  readonly logout: () => void;
  readonly refresh: () => Promise<void>;
  readonly updateProfile: (input: { readonly name?: string; readonly image?: string | null }) => Promise<void>;
}

const STORAGE_KEY = 'taskflow-auth';
const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredAuth(): AuthResultDto | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthResultDto;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }): JSX.Element {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserDto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = readStoredAuth();
    if (stored) {
      setToken(stored.token);
      setUser(stored.user);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!token || !user) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  }, [token, user]);

  async function applyAuth(result: AuthResultDto): Promise<void> {
    setToken(result.token);
    setUser(result.user);
  }

  async function login(email: string, password: string): Promise<void> {
    const result = await authService.login({ email, password });
    await applyAuth(result);
  }

  async function register(name: string, email: string, password: string): Promise<void> {
    const result = await authService.register({ name, email, password });
    await applyAuth(result);
  }

  function logout(): void {
    setToken(null);
    setUser(null);
  }

  async function refresh(): Promise<void> {
    if (!token) {
      return;
    }

    const nextUser = await authService.me(token);
    setUser(nextUser);
  }

  async function updateProfile(input: { readonly name?: string; readonly image?: string | null }): Promise<void> {
    if (!token) {
      return;
    }

    const nextUser = await authService.updateMe(token, input);
    setUser(nextUser);
  }

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, loading, login, register, logout, refresh, updateProfile }),
    [user, token, loading, login, register, logout, refresh, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return value;
}
