import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { RouteError } from '@/components/layout/RouteError';
import { basePath } from '@/lib/paths';
import { keepContent, loadAmenities, loadDining, loadHome, loadRooms } from './loaders';

/** Every page is its own chunk. Each page module exports its component as `Component`. */
export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <RouteError />,
      hydrateFallbackElement: <div className="min-h-svh" aria-busy="true" />,
      children: [
        { index: true, loader: loadHome, shouldRevalidate: keepContent, lazy: () => import('@/pages/Home') },
        { path: 'rooms', loader: loadRooms, shouldRevalidate: keepContent, lazy: () => import('@/pages/Rooms') },
        { path: 'dining', loader: loadDining, shouldRevalidate: keepContent, lazy: () => import('@/pages/Dining') },
        { path: 'amenities', loader: loadAmenities, shouldRevalidate: keepContent, lazy: () => import('@/pages/Amenities') },
        { path: 'contact', loader: loadRooms, shouldRevalidate: keepContent, lazy: () => import('@/pages/Contact') },
        { path: 'terms', lazy: () => import('@/pages/Terms') },
        { path: 'privacy', lazy: () => import('@/pages/Privacy') },
        { path: 'credits', lazy: () => import('@/pages/Credits') },
        { path: '*', lazy: () => import('@/pages/NotFound') },
      ],
    },
  ],
  { basename: basePath || '/' },
);
