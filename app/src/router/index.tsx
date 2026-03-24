import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@components/layout';
import { DashboardPage } from '@pages/dashboard';
import { QueuesPage } from '@pages/queues';
import { ExchangesPage } from '@pages/exchanges';
import { UsersPage } from '@pages/users';
import { PermissionsPage } from '@pages/permissions';
import { LoginPage } from '@pages/login';
import { RequireAuth } from '@auth';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'queues', element: <QueuesPage /> },
          { path: 'exchanges', element: <ExchangesPage /> },
          { path: 'users', element: <UsersPage /> },
          { path: 'permissions', element: <PermissionsPage /> },
        ],
      },
    ],
  },
]);
