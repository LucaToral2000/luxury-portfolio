// Visor 3D de piezas (pestaña "Interactive 3D" de la sección de ofertas de lucatoral.com).
// Origen: visor-3piezas-v11.html de Luca (10-12-2026). Cambios para la web, los mismos que en halo-viewer.js:
// assets por parámetro (cifrados con scripts/protect-3d.mjs; las piezas comparten clave y HDRI con la portada),
// zoom con la rueda solo encima del visor, en táctil solo autorrotación (el dedo sigue haciendo scroll),
// ResizeObserver, pause(), dispose(), onFirstFrame/onPiece y zoomBy. Sin panel de ajustes ni medidor de fps.
// No tocar los valores de P/SET aquí: se ajustan en el prototipo y se vuelven a copiar.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { MeshBVH, MeshBVHUniformStruct, BVHShaderGLSL } from 'three-mesh-bvh';

const P = {
  // valores validados por Luca (04-12-2026, 15:38)
  ior: 2.417, fire: 2.05, bounces: 3,
  gemBlack: 0.13, gemGamma: 1.3, envIntensityGem: 1.55,
  // oro
  goldRoughness: 0.17, metalBlack: 0.07, metalGamma: 1.75, envIntensityMetal: 0.6, goldAO: 1.0,
  // escena
  toneMapping: 'Neutral', exposure: 0.85, envRotation: 0,
  bloom: 0.08, bloomThreshold: 6.7, vignette: 0.0,
  // destellos: bloom SOLO en las gemas (máscara en alfa)
  glint: 0.27, glintThreshold: 4.6, glintRadius: 0,
  taa: true,
  // fondo y suelo (S02 en neutro: centro blanco cálido muy leve, borde gris perla frío)
  bgCenter: '#ffffff', bgEdge: '#f4f4f4', bgSolid: '#ffffff', bgBrightness: 1.6,   // fondo blanco continuo (estilo Auralith)
  autoRotate: true,
  stoneRotation: true,   // cada brillante girado sobre su eje (destellos variados)
};

const SET = {
  floorR: 0.145401, fadeStart: 0.058853, fadeEnd: 0.145401,
  bgOffset: [0, 0.15], bgRamp: [0, 1.35],
  camera: { elevationDeg: 25, azimuthDeg: 55, distance: 0.11, hfov: 23.9132, refAspect: 4 / 3 },   // hero anillo tumbado (07-12-2026); hfov de S02   // S02: elev 24°, hfov 23,9°; distancia ajustada al anillo
  minElevationDeg: 5,            // tope inferior de la cámara (sin fundido por vista)
  azimuthRangeDeg: [-50, 105],   // giro permitido (mismo criterio que camera.azimuthDeg): no se ve la parte de atrás de la pieza
};


// ---------------------------------------------------------------------------------------------
function brilliantGeometry({ beta = 34.5, alpha = 40.75, rt = 0.285, rs = 0.4, rq = 0.125, gt = 0.03 } = {}) {
  const tb = Math.tan(THREE.MathUtils.degToRad(beta)), ta = Math.tan(THREE.MathUtils.degToRad(alpha));
  const c225 = Math.cos(Math.PI / 8);
  const z0 = gt / 2, z1 = -gt / 2, zc = z1 - 0.5 * ta;
  const az = (k) => (k * Math.PI) / 8;
  const p = (r, a, z) => new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z);
  const Gt = [], Gb = [], T = [], S = [], Q = [];
  for (let k = 0; k < 16; k++) { Gt.push(p(0.5, az(k), z0)); Gb.push(p(0.5, az(k), z1)); }
  for (let i = 0; i < 8; i++) {
    T.push(p(rt, az(2 * i), z0 + (0.5 - rt) * tb));
    S.push(p(rs, az(2 * i + 1), z0 + (0.5 - rs * c225) * tb));
    Q.push(p(rq, az(2 * i + 1), zc + rq * c225 * ta));
  }
  const C = new THREE.Vector3(0, 0, zc);
  const tris = [];
  for (let i = 1; i < 7; i++) tris.push([T[0], T[i], T[i + 1]]);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8, im = (i + 7) % 8, g0 = 2 * i, g1 = 2 * i + 1, g2 = (2 * i + 2) % 16;
    tris.push([T[i], S[i], T[j]]);
    tris.push([T[i], S[im], Gt[g0]], [T[i], Gt[g0], S[i]]);
    tris.push([S[i], Gt[g0], Gt[g1]], [S[i], Gt[g1], Gt[g2]]);
    tris.push([C, Gb[g0], Q[im]], [C, Q[i], Gb[g0]]);
    tris.push([Q[i], Gb[g1], Gb[g0]], [Q[i], Gb[g2], Gb[g1]]);
  }
  for (let k = 0; k < 16; k++) { const a = k, b = (k + 1) % 16; tris.push([Gt[a], Gb[a], Gb[b]], [Gt[a], Gb[b], Gt[b]]); }
  const mid = new THREE.Vector3(0, 0, (T[0].z + zc) / 2), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3();
  const pos = [];
  for (const t of tris) {
    e1.subVectors(t[1], t[0]); e2.subVectors(t[2], t[0]); n.crossVectors(e1, e2);
    c.copy(t[0]).add(t[1]).add(t[2]).divideScalar(3).sub(mid);
    const tt = n.dot(c) < 0 ? [t[0], t[2], t[1]] : t;
    for (const v of tt) pos.push(v.x, v.y, v.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

// "Revelado" del HDRI: hunde lo que queda por debajo de 'black' y sube el contraste de las fuentes de luz.
function developEnv(src, black, gamma) {
  const { width, height, data } = src.image;
  const half = src.type === THREE.HalfFloatType;
  const out = new Float32Array(width * height * 4);
  const rd = half ? (i) => THREE.DataUtils.fromHalfFloat(data[i]) : (i) => data[i];
  const ch = data.length / (width * height);
  for (let i = 0; i < width * height; i++) {
    const r = rd(i * ch), g = rd(i * ch + 1), b = rd(i * ch + 2);
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const k = l > 1e-6 ? Math.pow(Math.max(l - black, 0) / (1 - black), gamma) / l : 0;
    out[i * 4] = r * k; out[i * 4 + 1] = g * k; out[i * 4 + 2] = b * k; out[i * 4 + 3] = 1;
  }
  const t = new THREE.DataTexture(out, width, height, THREE.RGBAFormat, THREE.FloatType);
  t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.LinearSRGBColorSpace;
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
  t.flipY = src.flipY; t.needsUpdate = true;
  return t;
}

const lin = (hex) => new THREE.Color(hex);   // Color(hex) convierte sRGB -> lineal (ColorManagement activo)

// ---------------------------------------------------------------------------------------------
// Fondo + suelo comparten la función de color de fondo (el suelo se funde con él)
const BG_GLSL = /* glsl */ `
  uniform vec3 bgCenter; uniform vec3 bgEdge; uniform vec3 bgSolid;
  uniform vec2 bgOffset; uniform vec2 bgRamp; uniform vec2 bgNdcScale; uniform float viewFade;
  vec3 backgroundColor(vec2 ndc) {
    float d = length(ndc * bgNdcScale - bgOffset);
    float t = smoothstep(0.0, 1.0, (d - bgRamp.x) / (bgRamp.y - bgRamp.x));
    vec3 radial = mix(bgCenter, bgEdge, t);
    return mix(bgSolid, radial, viewFade);
  }
`;

function makeBackground(uniforms) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
      fragmentShader: `${BG_GLSL} varying vec2 vNdc; void main(){ gl_FragColor = vec4(backgroundColor(vNdc), 1.0); }`,
      depthTest: false, depthWrite: false,
    }),
  );
  m.frustumCulled = false; m.renderOrder = -10; m.name = 'Background';
  return m;
}

function makeFloor(uniforms, irradiance, emax) {
  const geo = new THREE.PlaneGeometry(2 * SET.floorR, 2 * SET.floorR).rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...uniforms,
      irradiance: { value: irradiance }, emax: { value: emax },
      albedo: { value: 1 }, floorR: { value: SET.floorR },
      floorFade: { value: new THREE.Vector2(SET.fadeStart, SET.fadeEnd) },
    },
    vertexShader: `varying vec3 vW; varying vec4 vClip;
      void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; vClip = gl_Position; }`,
    fragmentShader: `${BG_GLSL}
      uniform sampler2D irradiance; uniform float emax; uniform float albedo; uniform float floorR; uniform vec2 floorFade;
      varying vec3 vW; varying vec4 vClip;
      void main(){
        vec2 uv = (vW.xz + floorR) / (2.0 * floorR);
        vec3 ratio = pow(texture2D(irradiance, uv).rgb, vec3(2.2)) * emax;   // sombra + cáusticas (1 = sin sombra)
        vec3 bg = backgroundColor(vClip.xy / vClip.w);
        float f = smoothstep(floorFade.x, floorFade.y, length(vW.xz));
        vec3 c = mix(bg * ratio, bg, f);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new THREE.Mesh(geo, mat); m.name = 'Floor';
  return m;
}

// Suelo tal como lo ven los reflejos de la joya (sin fondo de cámara: se funde con el HDRI)
function makeReflectedFloor(irradiance, emax) {
  const geo = new THREE.PlaneGeometry(2 * SET.floorR, 2 * SET.floorR).rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: { irradiance: { value: irradiance }, emax: { value: emax }, albedo: { value: P.bgBrightness },
      floorR: { value: SET.floorR }, floorFade: { value: new THREE.Vector2(SET.fadeStart, SET.fadeEnd) } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform sampler2D irradiance; uniform float emax; uniform float albedo; uniform float floorR; uniform vec2 floorFade; varying vec3 vW;
      void main(){ vec2 uv = (vW.xz + floorR)/(2.0*floorR); vec3 ratio = pow(texture2D(irradiance, uv).rgb, vec3(2.2))*emax;
        gl_FragColor = vec4(albedo*ratio, 1.0 - smoothstep(floorFade.x, floorFade.y, length(vW.xz))); }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  });
  return new THREE.Mesh(geo, mat);
}

function makeSky(tex, rotY) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(5, 64, 32),
    new THREE.ShaderMaterial({
      uniforms: { map: { value: tex } },
      vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `#include <common>
        uniform sampler2D map; varying vec3 vD;
        void main(){ gl_FragColor = vec4(texture2D(map, equirectUv(normalize(vD))).rgb, 1.0); }`,
      side: THREE.BackSide, depthWrite: false,
    }),
  );
  m.rotation.y = rotY; m.renderOrder = -1;
  return m;
}

// ---------------------------------------------------------------------------------------------
const gemVertex = /* glsl */ `
  varying vec3 vLocalPos; varying vec3 vLocalCam;
  varying vec3 vM0; varying vec3 vM1; varying vec3 vM2;
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = modelMatrix * instanceMatrix;
    #endif
    vLocalPos = position;
    vLocalCam = (inverse(m) * vec4(cameraPosition, 1.0)).xyz;
    mat3 r = mat3(m);
    vM0 = normalize(r[0]); vM1 = normalize(r[1]); vM2 = normalize(r[2]);
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
  }
`;

const gemFragment = /* glsl */ `
  precision highp isampler2D;
  precision highp usampler2D;
  ${BVHShaderGLSL.common_functions}
  ${BVHShaderGLSL.bvh_struct_definitions}
  ${BVHShaderGLSL.bvh_ray_functions}
  uniform BVH bvh;
  uniform samplerCube envCube;
  uniform float envIntensity;
  uniform float iorR; uniform float iorG; uniform float iorB;
  varying vec3 vLocalPos; varying vec3 vLocalCam;
  varying vec3 vM0; varying vec3 vM1; varying vec3 vM2;

  vec3 env(vec3 dLocal) {
    vec3 d = normalize(mat3(vM0, vM1, vM2) * dLocal);
    return textureCube(envCube, d).rgb * envIntensity;
  }
  float schlick(float c, float r0) { return r0 + (1.0 - r0) * pow(1.0 - c, 5.0); }

  void main() {
    vec3 p = vLocalPos;
    vec3 rd = normalize(p - vLocalCam);
    vec3 n = normalize(cross(dFdx(p), dFdy(p)));
    if (dot(n, rd) > 0.0) n = -n;
    float r0 = pow((iorG - 1.0) / (iorG + 1.0), 2.0);
    float F = schlick(clamp(dot(-rd, n), 0.0, 1.0), r0);
    vec3 col = env(reflect(rd, n)) * F;
    vec3 dir = refract(rd, n, 1.0 / iorG);
    vec3 pos = p + dir * 1e-4;
    float thr = 1.0 - F;
    for (int i = 0; i < BOUNCES; i++) {
      uvec4 fi; vec3 fn; vec3 bc; float side; float dist;
      bool hit = bvhIntersectFirstHit(bvh, pos, dir, fi, fn, bc, side, dist);
      if (!hit) { col += thr * env(dir); thr = 0.0; break; }
      vec3 hp = pos + dir * dist;
      vec3 nOut = normalize(fn);
      if (dot(nOut, dir) < 0.0) nOut = -nOut;
      vec3 nIn = -nOut;
      vec3 tG = refract(dir, nIn, iorG);
      float Fx = 1.0;
      if (dot(tG, tG) > 1e-6) {
        Fx = schlick(clamp(dot(tG, nOut), 0.0, 1.0), r0);
        vec3 tR = refract(dir, nIn, iorR);
        vec3 tB = refract(dir, nIn, iorB);
        vec3 e;
        e.r = dot(tR, tR) > 1e-6 ? env(tR).r : 0.0;
        e.g = env(tG).g;
        e.b = dot(tB, tB) > 1e-6 ? env(tB).b : 0.0;
        col += thr * (1.0 - Fx) * e;
      }
      thr *= Fx;
      if (thr < 0.004) break;
      dir = reflect(dir, nIn);
      pos = hp + dir * 1e-4;
    }
    col += thr * env(dir) * 0.6;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function makeGemMaterial(geometry, envCube) {
  const bvh = new MeshBVH(geometry, { maxLeafSize: 1, strategy: 0 });
  const uniforms = {
    bvh: { value: new MeshBVHUniformStruct() },
    envCube: { value: envCube },
    envIntensity: { value: P.envIntensityGem },
    iorR: { value: 0 }, iorG: { value: 0 }, iorB: { value: 0 },
  };
  uniforms.bvh.value.updateFrom(bvh);
  return new THREE.ShaderMaterial({ uniforms, vertexShader: gemVertex, fragmentShader: gemFragment, defines: { BOUNCES: P.bounces } });
}

const VignetteShader = {
  uniforms: { tDiffuse: { value: null }, amount: { value: 0.12 }, aspect: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float amount; uniform float aspect; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = (vUv - 0.5) * vec2(1.0, 1.0/aspect);
      float m = 1.0 - smoothstep(0.32, 0.75, length(d)); gl_FragColor = vec4(c.rgb * (amount*m + 1.0 - amount), c.a); }`,
};

// TAA en movimiento: reproyecta el histórico con la profundidad (la escena es estática, solo se mueve la cámara)
// y lo recorta al rango de color de los 3x3 vecinos para no dejar estelas.
class TAAPass extends ShaderPass {
  constructor(w, h) {
    super({
      uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, tHistory: { value: null },
        invVP: { value: new THREE.Matrix4() }, prevVP: { value: new THREE.Matrix4() }, texel: { value: new THREE.Vector2() }, blend: { value: 0.12 }, valid: { value: 0 }, clampOn: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D tDepth; uniform sampler2D tHistory;
        uniform mat4 invVP; uniform mat4 prevVP; uniform vec2 texel; uniform float blend; uniform float valid; uniform float clampOn; varying vec2 vUv;
        void main(){
          vec4 cur = texture2D(tDiffuse, vUv);
          vec4 mn = cur, mx = cur, avg = vec4(0.0);
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec4 s = texture2D(tDiffuse, vUv + vec2(x, y) * texel); mn = min(mn, s); mx = max(mx, s); avg += s; }
          avg /= 9.0;
          float d = texture2D(tDepth, vUv).r;
          vec2 prevUv = vUv;
          if (d < 0.99999) {
            vec4 wp = invVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); wp /= wp.w;
            vec4 pp = prevVP * wp; prevUv = pp.xy / pp.w * 0.5 + 0.5;
          }
          if (valid < 0.5 || any(lessThan(prevUv, vec2(0.0))) || any(greaterThan(prevUv, vec2(1.0)))) { gl_FragColor = cur; return; }
          vec4 hist = texture2D(tHistory, prevUv); if (clampOn > 0.5) hist = clamp(hist, mn, mx);
          vec4 res = mix(hist, cur, blend);
          gl_FragColor = clampOn > 0.5 ? max(res + (cur - avg) * 0.3, vec4(0.0)) : res;   // enfoque ligero solo en movimiento
        }`,
    });
    this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }));
    this._prevVP = new THREE.Matrix4(); this._nextPrev = new THREE.Matrix4(); this.valid = false; this.enabled = false;
    this.copy = new ShaderPass({ uniforms: { tDiffuse: { value: null } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }` });
  }
  setPrev(cam) { cam.updateProjectionMatrix(); this._nextPrev.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); }
  setCurrent(cam) { cam.updateProjectionMatrix(); this.uniforms.invVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); }
  commit() { this._prevVP.copy(this._nextPrev); if (!this.enabled) this.valid = false; }
  setSize(w, h) { this.rt.forEach((r) => r.setSize(w, h)); this.uniforms.texel.value.set(1 / w, 1 / h); this.valid = false; }
  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDiffuse.value = readBuffer.texture;
    this.uniforms.tDepth.value = readBuffer.depthTexture;
    this.uniforms.tHistory.value = this.rt[0].texture;
    this.uniforms.prevVP.value.copy(this._prevVP);
    this.uniforms.valid.value = this.valid ? 1 : 0;
    renderer.setRenderTarget(this.rt[1]); this._fsQuad.render(renderer);
    this.rt.reverse(); this.valid = true;
    this.copy.uniforms.tDiffuse.value = this.rt[0].texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.copy._fsQuad.render(renderer);
  }
}

// ---------------------------------------------------------------------------------------------
// Archivos cifrados por scripts/protect-3d.mjs ("LT3D" + longitud + nonce + datos). Igual que en halo-viewer.js.
function keystream(s, nonce, words) {
  let a = (s[0] ^ nonce) >>> 0, b = s[1], c = (s[2] ^ Math.imul(nonce, 0x85ebca6b)) >>> 0, d = s[3];
  const out = new Uint32Array(words);
  for (let i = 0; i < 8; i++) { const t = a ^ (a << 11); a = b; b = c; c = d; d = (d ^ (d >>> 19) ^ t ^ (t >>> 8)) >>> 0; }
  for (let i = 0; i < words; i++) {
    const t = a ^ (a << 11); a = b; b = c; c = d; d = (d ^ (d >>> 19) ^ t ^ (t >>> 8)) >>> 0;
    out[i] = d;
  }
  return out;
}
async function fetchLocked(url, key, idx) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw new Error('asset ' + res.status);
  const buf = await res.arrayBuffer();
  const view = new DataView(buf);
  if (view.getUint32(0, false) !== 0x4c543344) throw new Error('bad asset');
  const len = view.getUint32(4, true);
  const nonce = view.getUint32(8, true);
  const words = (buf.byteLength - 12) / 4;
  const body = new Uint32Array(buf, 12, words);
  const ks = keystream(key, (nonce ^ idx) >>> 0, words);
  for (let i = 0; i < words; i++) body[i] ^= ks[i];
  return buf.slice(12, 12 + len);
}
const asJSON = (b) => JSON.parse(new TextDecoder().decode(b));

/**
 * pieces: [{ id, glb, stones, floor, placement, metal, camera, azimuthRangeDeg }] (glb/stones/placement cifrados).
 */
export async function start(container, { pieces: PIECES, hdr: HDR_URL, key, interactive = true, maxPixelRatio = 1.5, onFirstFrame, onPiece } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  // resolución fija: cambiarla en marcha reasigna ~12 render targets y provoca tirones; solo se baja UNA vez si el equipo no llega
  const maxPR = Math.min(window.devicePixelRatio, maxPixelRatio);
  let still = 0;   // fotogramas renderizados desde el último cambio de cámara/escena
  renderer.setPixelRatio(maxPR);
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, container.clientWidth / container.clientHeight, 0.005, 10);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.06; controls.enablePan = false;
  const d0 = SET.camera.distance;
  controls.minDistance = d0 / 2.2; controls.maxDistance = d0 * 1.6;
  controls.minPolarAngle = THREE.MathUtils.degToRad(10);    // elevación máx. 80°
  controls.maxPolarAngle = THREE.MathUtils.degToRad(90 - SET.minElevationDeg);
  // azimut de OrbitControls = 180° − azimut del set; el intervalo pasa por ±180°, por eso se usa 75°…230°
  controls.minAzimuthAngle = THREE.MathUtils.degToRad(180 - SET.azimuthRangeDeg[1]);
  controls.maxAzimuthAngle = THREE.MathUtils.degToRad(180 - SET.azimuthRangeDeg[0]);
  controls.autoRotateSpeed = 0.5;
  controls.enableZoom = false;   // se decide en cada giro de rueda (ver onWheelCapture)
  controls.enabled = interactive;
  if (!interactive) renderer.domElement.style.pointerEvents = 'none';
  renderer.domElement.style.display = 'block';

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const hdr = await new EXRLoader().loadAsync(HDR_URL);
  hdr.mapping = THREE.EquirectangularReflectionMapping;

  // fondo y suelo (compartidos; el suelo cambia de textura con cada pieza)
  const bgU = {
    bgCenter: { value: lin(P.bgCenter) }, bgEdge: { value: lin(P.bgEdge) }, bgSolid: { value: lin(P.bgSolid) },
    bgOffset: { value: new THREE.Vector2(...SET.bgOffset) }, bgRamp: { value: new THREE.Vector2(...SET.bgRamp) },
    bgNdcScale: { value: new THREE.Vector2(1, 1) }, viewFade: { value: 1 },
  };
  scene.add(makeBackground(bgU));
  const floor = makeFloor(bgU, null, 1);
  scene.add(floor);

  // material de metal con oclusión horneada (_AO): uno por pieza (color y rugosidad propios)
  const aoU = { value: P.goldAO };
  function makeMetal(m) {
    const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(...m.color), metalness: 1, roughness: m.roughness });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.aoStrength = aoU;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float _ao;\nvarying float vBakedAO;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBakedAO = _ao;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float aoStrength;\nvarying float vBakedAO;')
        .replace('#include <aomap_fragment>', `#include <aomap_fragment>
          { float bao = mix(1.0, vBakedAO, aoStrength);
            reflectedLight.indirectDiffuse *= bao;
            reflectedLight.indirectSpecular *= bao; }`);
    };
    mat.customProgramCacheKey = () => 'metal-bakedao';
    return mat;
  }

  // entornos: cielo (HDRI revelado) + suelo horneado de la pieza, vistos desde el centro de la joya
  const pmrem = new THREE.PMREMGenerator(renderer);
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: false });
  const cubeCam = new THREE.CubeCamera(0.002, 20, cubeRT);
  let metalRT = null, metalKey = '', gemKey = '', cur = null;
  const devCache = new Map();
  function developed(black, gamma) {
    const k = black + '/' + gamma;
    if (!devCache.has(k)) { if (devCache.size > 4) { for (const t of devCache.values()) t.dispose(); devCache.clear(); } devCache.set(k, developEnv(hdr, black, gamma)); }
    return devCache.get(k);
  }
  function envScene(tex, piece) {
    const s = new THREE.Scene();
    s.add(makeSky(tex, THREE.MathUtils.degToRad(P.envRotation)));
    const rf = makeReflectedFloor(piece.floorTex, piece.placement.floorEmax); rf.material.uniforms.albedo.value = P.bgBrightness; s.add(rf);
    return s;
  }
  function disposeScene(s) { s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
  function updateEnvs() {
    if (!cur) return;
    const mk = `${cur.id}/${P.metalBlack}/${P.metalGamma}/${P.envRotation}/${P.bgBrightness}`;
    if (mk !== metalKey) {
      const s = envScene(developed(P.metalBlack, P.metalGamma), cur);
      metalRT?.dispose(); metalRT = pmrem.fromScene(s, 0, 0.002, 20, { size: 256, position: cur.center });
      scene.environment = metalRT.texture; disposeScene(s); metalKey = mk;
    }
    const gk = `${cur.id}/${P.gemBlack}/${P.gemGamma}/${P.envRotation}/${P.bgBrightness}`;
    if (gk !== gemKey) {
      const s = envScene(developed(P.gemBlack, P.gemGamma), cur);
      cubeCam.position.copy(cur.center); cubeCam.update(renderer, s); disposeScene(s); gemKey = gk;
    }
  }

  // ---- piezas: cada una con su GLB, piedras, suelo horneado, colocación, metal y cámara ----
  const base = brilliantGeometry();
  const gemMats = [];
  const cache = new Map();
  async function buildPiece(def) {
    const [gltf, stones, floorTex, placement] = await Promise.all([
      fetchLocked(def.glb, key, 0).then((b) => loader.parseAsync(b, '')), fetchLocked(def.stones, key, 1).then(asJSON),
      new THREE.TextureLoader().loadAsync(def.floor), fetchLocked(def.placement, key, 2).then(asJSON),
    ]);
    floorTex.colorSpace = THREE.NoColorSpace; floorTex.flipY = false; floorTex.minFilter = THREE.LinearFilter; floorTex.generateMipmaps = false; floorTex.needsUpdate = true;
    const jewel = new THREE.Group();
    jewel.position.fromArray(placement.position);
    if (placement.quaternion) jewel.quaternion.fromArray(placement.quaternion); else jewel.rotation.y = THREE.MathUtils.degToRad(placement.yawDeg);
    jewel.scale.setScalar(placement.scale);
    const metal = makeMetal(def.metal);
    const ring = gltf.scene;
    ring.traverse((o) => { if (o.isMesh) { o.geometry.computeVertexNormals(); o.material = metal; } });
    jewel.add(ring);
    // piedra principal (malla propia, admite oval) + resto instanciadas (una sola geometría / BVH)
    const main = stones[0], rest = stones.slice(1);
    const mainGeo = base.clone(); mainGeo.scale(main.l / main.w, 1, 1); mainGeo.computeVertexNormals();
    const mainMat = makeGemMaterial(mainGeo, cubeRT.texture);
    const mainMesh = new THREE.Mesh(mainGeo, mainMat);
    mainMesh.position.fromArray(main.p); mainMesh.quaternion.fromArray(main.q); mainMesh.scale.setScalar(main.w);
    jewel.add(mainMesh);
    const restMat = makeGemMaterial(base, cubeRT.texture);
    restMat.userData.rest = true;   // pavé: piedras pequeñas, 2 rebotes bastan
    const rounds = new THREE.InstancedMesh(base, restMat, rest.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
    const zAxis = new THREE.Vector3(0, 0, 1), qSpin = new THREE.Quaternion();
    const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    rest.forEach((d, i) => {
      q.fromArray(d.q);
      if (P.stoneRotation) q.multiply(qSpin.setFromAxisAngle(zAxis, rnd(i) * Math.PI / 4));
      rounds.setMatrixAt(i, m4.compose(v.fromArray(d.p), q, s3.setScalar(d.w)));
    });
    rounds.instanceMatrix.needsUpdate = true;
    jewel.add(rounds);
    gemMats.push(mainMat, restMat);
    jewel.updateMatrixWorld(true);
    const center = new THREE.Box3().setFromObject(jewel).getCenter(new THREE.Vector3());
    const target = new THREE.Box3().setFromObject(ring).getCenter(new THREE.Vector3());
    return { id: def.id, def, jewel, metal, floorTex, placement, center, target, gems: [mainMat, restMat] };
  }
  function getPiece(i) {
    if (!cache.has(i)) cache.set(i, buildPiece(PIECES[i]).catch((e) => { cache.delete(i); throw e; }));
    return cache.get(i);
  }
  function applyCamera(piece) {
    const c = piece.def.camera;
    controls.target.copy(piece.target);
    const el = THREE.MathUtils.degToRad(c.elevationDeg), az = THREE.MathUtils.degToRad(c.azimuthDeg);
    camera.position.copy(piece.target).add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(c.distance));
    camera.lookAt(piece.target);
    controls.minDistance = c.distance / 2.2; controls.maxDistance = c.distance * 1.6;
    const r = piece.def.azimuthRangeDeg ?? [-180, 180];
    if (r[1] - r[0] >= 360) { controls.minAzimuthAngle = -Infinity; controls.maxAzimuthAngle = Infinity; }
    else { controls.minAzimuthAngle = THREE.MathUtils.degToRad(180 - r[1]); controls.maxAzimuthAngle = THREE.MathUtils.degToRad(180 - r[0]); }
    controls.update();
  }
  function showPiece(piece) {
    if (cur) scene.remove(cur.jewel);
    cur = piece;
    scene.add(piece.jewel);
    floor.material.uniforms.irradiance.value = piece.floorTex;
    floor.material.uniforms.emax.value = piece.placement.floorEmax;
    P.goldRoughness = piece.def.metal.roughness;
    applyCamera(piece);
  }
  let current = 0;
  showPiece(await getPiece(0));

  // post
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2, depthTexture: new THREE.DepthTexture(1, 1) }));
  composer.setPixelRatio(maxPR);
  composer.setSize(container.clientWidth, container.clientHeight);
  composer.addPass(new RenderPass(scene, camera));
  const taa = new TAAPass(1, 1);
  composer.addPass(taa);
  // (fuera: bloom general — a 0.08/umbral 6.7 no se veía y costaba ~11 pasadas por fotograma; y la acumulación aparte:
  //  el TAA con jitter ya converge con la cámara quieta, sin reiniciar el histórico al pasar de quieto a movimiento)
  // destellos: segundo bloom cuyo filtro de brillo solo deja pasar luces muy intensas y casi neutras
  // (las de las gemas; los brillos del oro son amarillos saturados y el suelo nunca llega al umbral)
  const glint = new UnrealBloomPass(new THREE.Vector2(container.clientWidth, container.clientHeight), P.glint, P.glintRadius, P.glintThreshold);
  // máscara de gemas: el metal (de cualquier color, también oro blanco) se pinta negro y las piedras blanco
  const maskRT = new THREE.WebGLRenderTarget(1, 1, { samples: 0 });
  const maskBlack = new THREE.MeshBasicMaterial({ color: 0x000000 }), maskWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const maskPass = {
    enabled: true, needsSwap: false, renderToScreen: false, clear: false,
    setSize(w, h) { maskRT.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2)); },   // a 1/4: solo es una máscara para el halo de los destellos
    render(r) {
      if (!cur || P.glint <= 0) return;
      const saved = [];
      cur.jewel.traverse((o) => { if (o.isMesh) { saved.push([o, o.material]); o.material = (o.material.isShaderMaterial ? maskWhite : maskBlack); } });
      const bgVis = scene.children.map((o) => [o, o.visible]);
      scene.children.forEach((o) => { if (o !== cur.jewel) o.visible = false; });
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      r.setClearColor(0x000000, 1); r.setRenderTarget(maskRT); r.clear(); r.render(scene, camera);
      r.setClearColor(cc, ca);
      bgVis.forEach(([o, v]) => { o.visible = v; }); saved.forEach(([o, m]) => { o.material = m; });
    },
    dispose() {},
  };
  glint.materialHighPassFilter.uniforms.tGemMask = { value: maskRT.texture };
  glint.materialHighPassFilter.fragmentShader = glint.materialHighPassFilter.fragmentShader
    .replace('uniform sampler2D tDiffuse;', 'uniform sampler2D tDiffuse;\nuniform sampler2D tGemMask;')
    .replace('gl_FragColor = mix( outputColor, texel, alpha );',
      'alpha *= texture2D(tGemMask, vUv).r; gl_FragColor = mix( outputColor, vec4(texel.rgb, 1.0), alpha );');
  glint.materialHighPassFilter.needsUpdate = true;
  // halo corto: casi todo el peso en los niveles finos (destello nítido, sin velo sobre el oro)
  const setGlintFactors = () => { glint.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.55, 0.18, 0.04, 0.0]; };
  composer.addPass(maskPass);
  composer.addPass(glint);
  const vignette = new ShaderPass(VignetteShader);
  composer.addPass(vignette);
  composer.addPass(new OutputPass());

  function applyParams() {
    updateEnvs();
    renderer.toneMapping = THREE[P.toneMapping + 'ToneMapping'];
    renderer.toneMappingExposure = P.exposure;
    scene.environmentIntensity = P.envIntensityMetal;
    const spread = 0.044 * P.fire;
    for (const gm of gemMats) {
      gm.uniforms.envIntensity.value = P.envIntensityGem;
      gm.uniforms.iorG.value = P.ior; gm.uniforms.iorR.value = P.ior - spread * 0.4; gm.uniforms.iorB.value = P.ior + spread * 0.6;
      const nb = gm.userData.rest ? Math.min(2, P.bounces) : P.bounces;
      if (gm.defines.BOUNCES !== nb) { gm.defines.BOUNCES = nb; gm.needsUpdate = true; }
    }
    if (cur) { cur.metal.roughness = P.goldRoughness; cur.def.metal.roughness = P.goldRoughness; } aoU.value = P.goldAO; still = 0;
    bgU.bgCenter.value = lin(P.bgCenter).multiplyScalar(P.bgBrightness); bgU.bgEdge.value = lin(P.bgEdge).multiplyScalar(P.bgBrightness); bgU.bgSolid.value = lin(P.bgSolid).multiplyScalar(P.bgBrightness);
    glint.strength = P.glint; glint.threshold = P.glintThreshold; glint.radius = 0; setGlintFactors();
    vignette.uniforms.amount.value = P.vignette; vignette.enabled = P.vignette > 0; glint.enabled = P.glint > 0;
    controls.autoRotate = P.autoRotate;
  }
  applyParams();

  // encuadre: mismo campo horizontal que la referencia 4:3; en formatos más estrechos se abre el vertical
  function resize() {
    const w = container.clientWidth, h = container.clientHeight, a = w / h;
    const tanH = Math.tan(THREE.MathUtils.degToRad(SET.camera.hfov / 2));
    const tanVref = tanH / SET.camera.refAspect;
    const tanV = Math.max(tanVref, tanH / a);
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(tanV)); camera.aspect = a; camera.updateProjectionMatrix();
    bgU.bgNdcScale.value.set((tanV * a) / tanH, (tanV * SET.camera.refAspect) / tanH);
    renderer.setSize(w, h); composer.setSize(w, h);
    vignette.uniforms.aspect.value = a; still = 0;
  }
  resize();
  let rw = container.clientWidth, rh = container.clientHeight;
  const ro = new ResizeObserver(() => {
    if (container.clientWidth === rw && container.clientHeight === rh) return;
    rw = container.clientWidth; rh = container.clientHeight; resize();
  });
  ro.observe(container);

  let running = true, paused = false, firstFrame = false, disposed = false;
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; });
  io.observe(container);
  // Compila todos los shaders antes del primer fotograma (sin tirones al empezar)
  if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera);
  // Bucle: TAA siempre activo con jitter subpíxel (Halton 2,3). En movimiento suaviza bordes sin estelas; con la cámara
  // quieta el mismo histórico converge a una imagen limpia y, tras STILL_FRAMES, se deja de renderizar (0 GPU en reposo).
  // Sin cambios de resolución en marcha. Única adaptación: si en los primeros segundos en movimiento el equipo va por
  // encima de 22 ms/fotograma, se baja la resolución UNA vez (a 1.0) y no se vuelve a tocar.
  const STILL_FRAMES = 40;
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  let frame = 0, dir = 0, prevTh = 0, lastT = performance.now(), probe = [], downgraded = false;
  const stats = { ms: 0, worst: 0, fps: 0, pr: maxPR, _n: 0, _sum: 0, _w: 0, _t0: performance.now() };
  controls.addEventListener('change', () => { still = 0; });

  // Zoom con la rueda solo con el ratón encima del visor (fuera, la rueda baja la página).
  // En el tope de zoom la rueda deja de quedarse atrapada y vuelve a mover la página.
  const onWheelCapture = (e) => {
    if (!interactive) { controls.enableZoom = false; return; }
    const d = camera.position.distanceTo(controls.target);
    const atLimit = e.deltaY > 0 ? d >= controls.maxDistance * 0.995 : d <= controls.minDistance * 1.005;
    controls.enableZoom = !atLimit;
  };
  container.addEventListener('wheel', onWheelCapture, { capture: true, passive: true });
  let zoomGoal = null;
  function zoomBy(f) {
    const d = (zoomGoal ?? camera.position.distanceTo(controls.target)) * f;
    zoomGoal = THREE.MathUtils.clamp(d, controls.minDistance, controls.maxDistance);
    still = 0;
  }

  renderer.setAnimationLoop(() => {
    if (!running || paused || document.hidden) { lastT = performance.now(); return; }
    const now = performance.now(), dt = Math.min(now - lastT, 100); lastT = now;
    if (controls.autoRotate && controls.maxAzimuthAngle - controls.minAzimuthAngle < 2 * Math.PI) {
      let th = controls.getAzimuthalAngle(); if (th < 0) th += 2 * Math.PI;
      const lo = controls.minAzimuthAngle, hi = controls.maxAzimuthAngle, m = THREE.MathUtils.degToRad(0.5);
      if (th > hi - m && dir > 0) { controls.autoRotateSpeed *= -1; dir = -1; }
      else if (th < lo + m && dir < 0) { controls.autoRotateSpeed *= -1; dir = 1; }
      prevTh = th;
    }
    if (zoomGoal !== null) {
      const d = camera.position.distanceTo(controls.target), nd = d + (zoomGoal - d) * 0.16;
      camera.position.sub(controls.target).setLength(nd).add(controls.target);
      if (Math.abs(nd - zoomGoal) < d0 * 0.002) zoomGoal = null;
    }
    controls.update(dt / 1000);
    if (controls.autoRotate && controls.maxAzimuthAngle - controls.minAzimuthAngle < 2 * Math.PI) {
      let t2 = controls.getAzimuthalAngle(); if (t2 < 0) t2 += 2 * Math.PI; if (Math.abs(t2 - prevTh) > 1e-6) dir = Math.sign(t2 - prevTh);
    }
    if (still >= STILL_FRAMES) return;
    still++;
    // medidor
    stats._n++; stats._sum += dt; stats._w = Math.max(stats._w, dt);
    if (now - stats._t0 > 1000) { stats.ms = stats._sum / stats._n; stats.worst = stats._w; stats.fps = stats._n * 1000 / (now - stats._t0); stats._n = 0; stats._sum = 0; stats._w = 0; stats._t0 = now; }
    if (!downgraded && frame > 30 && frame < 300) {
      probe.push(dt);
      if (probe.length === 90) {
        probe.sort((a, b) => a - b);
        if (probe[45] > 22 && maxPR > 1) { renderer.setPixelRatio(1); composer.setPixelRatio(1); resize(); stats.pr = 1; }
        downgraded = true;
      }
    }
    const w = renderer.domElement.width, h = renderer.domElement.height;
    camera.updateMatrixWorld();
    taa.setPrev(camera);
    if (P.taa) { const k = (frame % 16) + 1; camera.setViewOffset(w, h, halton(k, 2) - 0.5, halton(k, 3) - 0.5, w, h); }
    taa.enabled = P.taa;
    // en movimiento: mezcla 0.1 con recorte de vecinos; quieta: media exacta de los fotogramas (supersampling limpio)
    taa.uniforms.blend.value = still <= 2 ? 0.1 : 1 / still; taa.uniforms.clampOn.value = still <= 2 ? 1 : 0;
    taa.setCurrent(camera);
    composer.render();
    taa.commit();
    camera.clearViewOffset();
    frame++;
    if (!firstFrame) { firstFrame = true; onFirstFrame?.(); }
  });

  // cambio de pieza: fundido corto del lienzo, cambio, entorno y cámara de la pieza, fundido de vuelta
  const canvas = renderer.domElement;
  canvas.style.transition = 'opacity 260ms ease';
  let switching = false;
  async function setPiece(i) {
    i = (i + PIECES.length) % PIECES.length;
    if (i === current || switching || disposed) return;
    switching = true;
    const ready = getPiece(i);                       // se descarga mientras se desvanece
    canvas.style.opacity = '0';
    try {
      const [piece] = await Promise.all([ready, new Promise((r) => setTimeout(r, 270))]);
      if (disposed) return;
      showPiece(piece); current = i; zoomGoal = null;
      applyParams();
      renderer.compile(scene, camera);
      still = 0; taa.valid = false;
      onPiece?.(i);
    } catch {
      /* si la pieza no carga, se queda la que había */
    } finally {
      requestAnimationFrame(() => { canvas.style.opacity = '1'; switching = false; });
    }
  }
  // precarga en segundo plano del resto de piezas cuando el navegador esté libre
  const ric = window.requestIdleCallback ?? ((f) => setTimeout(f, 1500));
  ric(() => { if (!disposed) PIECES.forEach((_, i) => i && getPiece(i).catch(() => {})); });

  function pause(p) { paused = p; if (!p) { lastT = performance.now(); still = 0; } }

  function dispose() {
    disposed = true;
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect(); controls.dispose();
    container.removeEventListener('wheel', onWheelCapture, { capture: true });
    if (cur) scene.remove(cur.jewel);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    for (const p of cache.values()) p.then((pc) => {
      pc.jewel.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      pc.floorTex.dispose();
    }).catch(() => {});
    for (const t of devCache.values()) t.dispose();
    metalRT?.dispose(); cubeRT.dispose(); pmrem.dispose(); hdr.dispose(); maskRT.dispose();
    composer.dispose?.(); renderer.dispose(); renderer.forceContextLoss();
    canvas.remove();
  }

  return { setPiece, zoomBy, pause, dispose, get current() { return current; }, count: PIECES.length };
}
