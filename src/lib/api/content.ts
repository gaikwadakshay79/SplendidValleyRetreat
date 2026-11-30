import type { MenuGroup, PackageItem, Panorama, Room } from '@/types';
import { endpoints, hasRemoteApi } from './config';

async function remote<T>(path: string): Promise<T> {
  const { api } = await import('./client');
  return (await api.get<T>(path)).data;
}

export async function fetchRooms(): Promise<Room[]> {
  return hasRemoteApi ? remote(endpoints.rooms) : (await import('@/data/rooms')).rooms;
}

export async function fetchMenu(): Promise<MenuGroup[]> {
  return hasRemoteApi ? remote(endpoints.menu) : (await import('@/data/menu')).menu;
}

export async function fetchPackage(): Promise<PackageItem[]> {
  return hasRemoteApi ? remote(endpoints.packageItems) : (await import('@/data/package')).packageItems;
}

export async function fetchPanoramas(): Promise<Panorama[]> {
  return hasRemoteApi ? remote(endpoints.panoramas) : (await import('@/data/panoramas')).panoramas;
}
