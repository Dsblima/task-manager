import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { AuthProvider } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import { Meta } from './components/layout/Meta';

export function App(): JSX.Element {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Meta />
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}

