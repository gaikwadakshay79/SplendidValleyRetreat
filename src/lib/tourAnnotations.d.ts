export interface TourAnnotation {
  id: string;
  /** Radians, Marzipano's way round: yaw turns right, pitch counts downwards. */
  yaw: number;
  pitch: number;
  title: string;
  description: string;
  /** Photo paths, relative to the annotations.json they came from, or http(s) addresses. */
  images: string[];
  link: string;
  linkLabel: string;
  /** Zoom percentages, 0 (widest) to 100 (closest). */
  minZoom: number;
  maxZoom: number;
  /** 1 keeps its label first when labels overlap. */
  priority: number;
}

export interface FovRange {
  min: number;
  max: number;
}

export interface LabelCandidate<T> {
  id: T;
  x: number;
  y: number;
  width: number;
  height: number;
  priority: number;
  was: boolean;
}

/** The parts of a Marzipano scene the annotations use. */
export interface AnnotationScene {
  view(): {
    fov(): number;
    width(): number;
    height(): number;
    coordinatesToScreen(coords: { yaw: number; pitch: number }, result?: object): { x: number | null; y: number | null };
    addEventListener(event: string, listener: () => void): void;
    removeEventListener(event: string, listener: () => void): void;
  };
  hotspotContainer(): {
    createHotspot(element: HTMLElement, coords: { yaw: number; pitch: number }): object;
    hasHotspot(hotspot: object): boolean;
    destroyHotspot(hotspot: object): void;
  };
}

export interface MountedAnnotations {
  update(): void;
  close(): void;
  setShown(shown: boolean): void;
  destroy(): void;
}

export const MAX_VFOV: number;
export const MAX_HFOV: number;
export function fovRange(width: number, height: number, faceSize: number, pixelRatio: number): FovRange;
export function zoomOf(fov: number, range: FovRange): number | null;
export function fovOf(zoom: number, range: FovRange): number;
export function inZoomRange(item: { minZoom: number; maxZoom: number }, zoom: number | null, was: boolean): boolean;
export function placeLabels<T>(candidates: LabelCandidate<T>[]): Set<T>;
export function safeUrl(url: unknown): string;
export function parseAnnotations(data: unknown): Record<string, TourAnnotation[]>;
export function loadAnnotations(url: string): Promise<Record<string, TourAnnotation[]>>;
export function mountAnnotations(options: {
  scene: AnnotationScene;
  items: TourAnnotation[];
  layer: HTMLElement;
  faceSize: number;
  resolve?: (path: string) => string | Promise<string>;
  texts?: { close?: string; more?: string; previous?: string; next?: string; enlarge?: string };
  onOpen?: (open: boolean) => void;
  onHover?: () => void;
}): MountedAnnotations;
