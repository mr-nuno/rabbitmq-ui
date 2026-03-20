import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout';
import { QueuesPage } from '@/pages/queues';
import { ExchangesPage } from '@/pages/exchanges';
import { UsersPage } from '@/pages/users';
import { PermissionsPage } from '@/pages/permissions';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/queues" replace /> },
      { path: 'queues', element: <QueuesPage /> },
      { path: 'exchanges', element: <ExchangesPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'permissions', element: <PermissionsPage /> },
    ],
  },
]);
