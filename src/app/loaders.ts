import type { ShouldRevalidateFunction } from 'react-router-dom';
import { fetchMenu, fetchPackage, fetchPanoramas, fetchRooms } from '@/lib/api/content';
import { queryClient } from '@/lib/query-client';
import { queryKeys } from '@/lib/query-keys';

/** Pages load their content before they render, so a restored scroll position has its full height. */
const rooms = () => queryClient.ensureQueryData({ queryKey: queryKeys.rooms, queryFn: fetchRooms });
const menu = () => queryClient.ensureQueryData({ queryKey: queryKeys.menu, queryFn: fetchMenu });
const packageItems = () => queryClient.ensureQueryData({ queryKey: queryKeys.packageItems, queryFn: fetchPackage });
const panoramas = () => queryClient.ensureQueryData({ queryKey: queryKeys.panoramas, queryFn: fetchPanoramas });

/** Waits for the content. A failed load is left for the page to show with its own retry button. */
async function settle(loads: Array<Promise<unknown>>) {
  await Promise.allSettled(loads);
  return null;
}

export const loadHome = () => settle([rooms(), menu(), packageItems()]);
export const loadRooms = () => settle([rooms()]);
export const loadDining = () => settle([menu(), packageItems()]);
export const loadAmenities = () => settle([panoramas()]);

/** Query strings only pre-select a room. The content is already in the cache. */
export const keepContent: ShouldRevalidateFunction = () => false;
