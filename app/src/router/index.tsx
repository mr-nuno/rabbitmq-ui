import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout';
import { QueuesPage } from '@/pages/queues';
import { ExchangesPage } from '@/pages/exchanges';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/queues" replace /> },
      { path: 'queues', element: <QueuesPage /> },
      { path: 'exchanges', element: <ExchangesPage /> },
    ],
  },
]);
