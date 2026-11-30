/** Every React Query key of the site, so that no key is ever typed twice. */
export const queryKeys = {
  rooms: ['rooms'] as const,
  menu: ['menu'] as const,
  packageItems: ['package'] as const,
  panoramas: ['panoramas'] as const,
} as const;
