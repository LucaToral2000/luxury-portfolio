export function start(
  container: HTMLElement,
  options: {
    assets: { glb: string; stones: string; hdr: string; floor: string; placement: string };
    key: Uint32Array;
    interactive?: boolean;
    autoRotate?: boolean;
    maxPixelRatio?: number;
    onFirstFrame?: () => void;
  },
): Promise<{ dispose: () => void; converged: () => boolean; zoomBy: (factor: number) => void }>;
