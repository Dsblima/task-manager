import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { ProtectedRoute } from '../components/layout/ProtectedRoute';
import { LandingPage } from '../pages/LandingPage/LandingPage';
import { AuthPage } from '../pages/AuthPage/AuthPage';
import { DashboardPage } from '../pages/DashboardPage/DashboardPage';
import { ProjectPage } from '../pages/ProjectPage/ProjectPage';
import { CardDetailsPage } from '../pages/CardDetailsPage/CardDetailsPage';
import { ProfilePage } from '../pages/ProfilePage/ProfilePage';
import { AdminPage } from '../pages/AdminPage/AdminPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/auth',
    element: <AuthPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          {
            path: '/projects',
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: '/dashboard',
            element: <DashboardPage />,
          },
          {
            path: '/projects/:id',
            element: <ProjectPage />,
          },
          {
            path: '/cards/:id',
            element: <CardDetailsPage />,
          },
          {
            path: '/profile',
            element: <ProfilePage />,
          },
          {
            path: '/admin',
            element: <AdminPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
