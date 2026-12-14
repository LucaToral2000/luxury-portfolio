// Generado por scripts/protect-3d.mjs. No editar a mano.
const p = [4209411539,2842185434,1221592756,408715841,1052658145,746793651,3742950924,4220001698];
export const k = () => Uint32Array.from([0, 1, 2, 3], (i) => (p[i * 2] ^ p[i * 2 + 1]) >>> 0);
