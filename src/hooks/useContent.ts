import { useQuery } from '@tanstack/react-query';
import { fetchMenu, fetchPackage, fetchPanoramas, fetchRooms } from '@/lib/api/content';
import { queryKeys } from '@/lib/query-keys';

export const useRooms = () => useQuery({ queryKey: queryKeys.rooms, queryFn: fetchRooms });
export const useMenu = () => useQuery({ queryKey: queryKeys.menu, queryFn: fetchMenu });
export const usePackage = () => useQuery({ queryKey: queryKeys.packageItems, queryFn: fetchPackage });
export const usePanoramas = () => useQuery({ queryKey: queryKeys.panoramas, queryFn: fetchPanoramas });
