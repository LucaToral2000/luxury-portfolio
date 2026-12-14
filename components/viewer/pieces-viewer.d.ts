export type ViewerPiece = {
  id: string;
  glb: string;
  stones: string;
  floor: string;
  placement: string;
  metal: { color: [number, number, number]; roughness: number };
  camera: { elevationDeg: number; azimuthDeg: number; distance: number };
  azimuthRangeDeg?: [number, number];
};

export function start(
  container: HTMLElement,
  options: {
    pieces: ViewerPiece[];
    hdr: string;
    key: Uint32Array;
    interactive?: boolean;
    maxPixelRatio?: number;
    onFirstFrame?: () => void;
    onPiece?: (i: number) => void;
  },
): Promise<{
  setPiece: (i: number) => Promise<void>;
  zoomBy: (factor: number) => void;
  pause: (paused: boolean) => void;
  dispose: () => void;
  readonly current: number;
  count: number;
}>;
