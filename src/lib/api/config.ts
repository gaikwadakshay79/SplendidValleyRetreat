/**
 * Where content comes from. With VITE_API_BASE_URL empty (the default) the
 * service modules read the typed files in src/data. Set it and the same
 * modules call the remote API through the shared Axios client.
 */
export const apiBaseUrl: string = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export const hasRemoteApi = apiBaseUrl !== '';

export const endpoints = {
  rooms: '/rooms',
  menu: '/menu',
  packageItems: '/package',
  panoramas: '/panoramas',
} as const;
