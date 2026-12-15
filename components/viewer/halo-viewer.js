// Visor 3D del anillo halo para la portada de lucatoral.com.
// Origen: 3D/prototipo/scripts/viewer.js (v8, validado por Luca el 07-12-2026). Cambios para la web:
// assets por parámetro (public/3d/h, cifrados con scripts/protect-3d.mjs), zoom con la rueda solo encima del visor,
// en táctil solo autorrotación (el dedo sigue haciendo scroll), ResizeObserver, dispose() y onFirstFrame.
// No tocar los valores de P/SET aquí: se ajustan en el prototipo y se vuelven a copiar.
// Visor anillo halo — lucatoral.com (prototipo v2)
// Set: réplica neutra del S02 PearlGlow de Pandora (fondo radial, suelo satinado con luz horneada que se
// funde con el fondo, HDRI de stripboxes, sombra de la luz key, cámara hero a 24°, fundido por vista v03).
// Oro: MeshPhysicalMaterial con entorno = HDRI + suelo (como Cycles). Diamantes: shader propio con trazado
// de rayos dentro de la piedra (three-mesh-bvh), Fresnel, reflexión total interna y dispersión R/G/B.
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
        invVP: { value: new THREE.Matrix4() }, prevVP: { value: new THREE.Matrix4() }, texel: { value: new THREE.Vector2() }, blend: { value: 0.12 }, valid: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D tDepth; uniform sampler2D tHistory;
        uniform mat4 invVP; uniform mat4 prevVP; uniform vec2 texel; uniform float blend; uniform float valid; varying vec2 vUv;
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
          vec4 hist = clamp(texture2D(tHistory, prevUv), mn, mx);
          vec4 res = mix(hist, cur, blend);
          gl_FragColor = max(res + (cur - avg) * 0.3, vec4(0.0));   // ligero enfoque: compensa el suavizado del histórico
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

// Media progresiva de fotogramas (ping-pong en HalfFloat)
class AccumulatePass extends ShaderPass {
  constructor(w, h) {
    super({
      uniforms: { tDiffuse: { value: null }, tAcc: { value: null }, weight: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D tAcc; uniform float weight; varying vec2 vUv;
        void main(){ gl_FragColor = mix(texture2D(tAcc, vUv), texture2D(tDiffuse, vUv), weight); }`,
    });
    this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }));
    this.count = 0; this.enabled = false;
    this.copy = new ShaderPass({ uniforms: { tDiffuse: { value: null } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }` });
  }
  reset() { this.count = 0; }
  setSize(w, h) { this.rt.forEach((r) => r.setSize(w, h)); this.count = 0; }
  render(renderer, writeBuffer, readBuffer) {
    // acumula readBuffer en rt[1] (a partir de rt[0]) y pasa el resultado al siguiente pase
    this.uniforms.tDiffuse.value = readBuffer.texture;
    this.uniforms.tAcc.value = this.rt[0].texture;
    this.uniforms.weight.value = 1 / (this.count + 1);
    renderer.setRenderTarget(this.rt[1]); this._fsQuad.render(renderer);
    this.rt.reverse(); this.count++;
    this.copy.uniforms.tDiffuse.value = this.rt[0].texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.copy._fsQuad.render(renderer);
  }
}

// ---------------------------------------------------------------------------------------------
// Archivos del visor cifrados por scripts/protect-3d.mjs ("LT3D" + longitud + nonce + datos).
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
  const buf = await (await fetch(url, { credentials: 'same-origin' })).arrayBuffer();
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

export async function start(container, { assets, key, interactive = true, maxPixelRatio = 2, autoRotate = P.autoRotate, onFirstFrame } = {}) {
  const ASSETS = assets;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const maxPR = Math.min(window.devicePixelRatio, maxPixelRatio);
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
  // Táctil: OrbitControls pone touch-action:none y atrapa la página. Con pan-y el deslizamiento vertical sigue
  // bajando la página y el horizontal gira la pieza; con dos dedos se acerca o se aleja.
  if (interactive) renderer.domElement.style.touchAction = 'pan-y';
  const onPointerDownCapture = (e) => { if (e.pointerType === 'touch') controls.enableZoom = true; };
  renderer.domElement.addEventListener('pointerdown', onPointerDownCapture, { capture: true });
  renderer.domElement.style.display = 'block';

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [gltf, stones, hdr, floorTex, placement] = await Promise.all([
    fetchLocked(ASSETS.glb, key, 0).then((b) => loader.parseAsync(b, '')),
    fetchLocked(ASSETS.stones, key, 1).then(asJSON),
    new EXRLoader().loadAsync(ASSETS.hdr),
    new THREE.TextureLoader().loadAsync(ASSETS.floor),
    fetchLocked(ASSETS.placement, key, 2).then(asJSON),
  ]);
  floorTex.colorSpace = THREE.NoColorSpace; floorTex.flipY = false; floorTex.needsUpdate = true;
  floorTex.minFilter = THREE.LinearFilter; floorTex.generateMipmaps = false;
  hdr.mapping = THREE.EquirectangularReflectionMapping;

  // fondo y suelo
  const bgU = {
    bgCenter: { value: lin(P.bgCenter) }, bgEdge: { value: lin(P.bgEdge) }, bgSolid: { value: lin(P.bgSolid) },
    bgOffset: { value: new THREE.Vector2(...SET.bgOffset) }, bgRamp: { value: new THREE.Vector2(...SET.bgRamp) },
    bgNdcScale: { value: new THREE.Vector2(1, 1) }, viewFade: { value: 1 },
  };
  scene.add(makeBackground(bgU));
  const floor = makeFloor(bgU, floorTex, placement.floorEmax);
  scene.add(floor);

  // joya: escala y giro del set (placement.json, el mismo con el que se horneó la sombra)
  const jewel = new THREE.Group();
  jewel.position.fromArray(placement.position);
  if (placement.quaternion) jewel.quaternion.fromArray(placement.quaternion);
  else jewel.rotation.y = THREE.MathUtils.degToRad(placement.yawDeg);
  jewel.scale.setScalar(placement.scale);
  scene.add(jewel);

  // cámara hero: apunta al centro de la joya, elevación y azimut de S02
  const jb = new THREE.Box3().setFromObject(gltf.scene).applyMatrix4(new THREE.Matrix4().compose(jewel.position, jewel.quaternion, jewel.scale));
  jb.getCenter(controls.target);
  const el = THREE.MathUtils.degToRad(SET.camera.elevationDeg), az = THREE.MathUtils.degToRad(SET.camera.azimuthDeg);
  camera.position.copy(controls.target).add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(d0));
  camera.lookAt(controls.target);

  const ring = gltf.scene;
  const goldMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(1.0, 0.70, 0.28), metalness: 1, roughness: P.goldRoughness });
  // oclusión ambiental horneada por vértice (_AO en el GLB): oscurece el reflejo del entorno en huecos y rincones
  const aoU = { value: P.goldAO };
  goldMat.onBeforeCompile = (sh) => {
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
  goldMat.customProgramCacheKey = () => 'gold-bakedao';
  ring.traverse((o) => { if (o.isMesh) { o.geometry.computeVertexNormals(); o.material = goldMat; } });
  jewel.add(ring);

  // entornos: escena de reflexión = cielo (HDRI revelado) + suelo horneado, vista desde el centro de la joya
  const center = new THREE.Vector3(); new THREE.Box3().setFromObject(jewel).getCenter(center);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: false });
  const cubeCam = new THREE.CubeCamera(0.002, 20, cubeRT); cubeCam.position.copy(center);
  let metalRT = null, metalKey = '', gemKey = '';
  function envScene(tex) {
    const s = new THREE.Scene();
    s.add(makeSky(tex, THREE.MathUtils.degToRad(P.envRotation)));
    const rf = makeReflectedFloor(floorTex, placement.floorEmax); rf.material.uniforms.albedo.value = P.bgBrightness; s.add(rf);
    return s;
  }
  function disposeScene(s) { s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); }
  function updateEnvs() {
    const mk = `${P.metalBlack}/${P.metalGamma}/${P.envRotation}/${P.bgBrightness}`;
    if (mk !== metalKey) {
      const t = developEnv(hdr, P.metalBlack, P.metalGamma); const s = envScene(t);
      metalRT?.dispose(); metalRT = pmrem.fromScene(s, 0, 0.002, 20, { size: 256, position: center });
      scene.environment = metalRT.texture; disposeScene(s); t.dispose(); metalKey = mk;
    }
    const gk = `${P.gemBlack}/${P.gemGamma}/${P.envRotation}/${P.bgBrightness}`;
    if (gk !== gemKey) {
      const t = developEnv(hdr, P.gemBlack, P.gemGamma); const s = envScene(t);
      cubeCam.update(renderer, s); disposeScene(s); t.dispose(); gemKey = gk;
    }
  }

  // piedras
  const base = brilliantGeometry();
  const ovalData = stones[0], roundData = stones.slice(1);
  const ovalGeo = base.clone(); ovalGeo.scale(ovalData.l / ovalData.w, 1, 1); ovalGeo.computeVertexNormals();
  const ovalMat = makeGemMaterial(ovalGeo, cubeRT.texture);
  const oval = new THREE.Mesh(ovalGeo, ovalMat);
  oval.position.fromArray(ovalData.p); oval.quaternion.fromArray(ovalData.q); oval.scale.setScalar(ovalData.w);
  jewel.add(oval);
  const roundMat = makeGemMaterial(base, cubeRT.texture);
  const rounds = new THREE.InstancedMesh(base, roundMat, roundData.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
  const zAxis = new THREE.Vector3(0, 0, 1), qSpin = new THREE.Quaternion();
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  roundData.forEach((d, i) => {
    q.fromArray(d.q);
    if (P.stoneRotation) q.multiply(qSpin.setFromAxisAngle(zAxis, rnd(i) * Math.PI / 4));   // simetría 8: 0–45°
    rounds.setMatrixAt(i, m4.compose(v.fromArray(d.p), q, s3.setScalar(d.w)));
  });
  rounds.instanceMatrix.needsUpdate = true;
  jewel.add(rounds);
  const gemMats = [ovalMat, roundMat];

  // post
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1) }));
  composer.setPixelRatio(maxPR);
  composer.setSize(container.clientWidth, container.clientHeight);
  composer.addPass(new RenderPass(scene, camera));
  const taa = new TAAPass(1, 1);
  composer.addPass(taa);
  const accum = new AccumulatePass(container.clientWidth * maxPR, container.clientHeight * maxPR);
  composer.addPass(accum);
  const bloom = new UnrealBloomPass(new THREE.Vector2(container.clientWidth, container.clientHeight), P.bloom, 0.1, P.bloomThreshold);
  composer.addPass(bloom);
  // destellos: segundo bloom cuyo filtro de brillo solo deja pasar luces muy intensas y casi neutras
  // (las de las gemas; los brillos del oro son amarillos saturados y el suelo nunca llega al umbral)
  const glint = new UnrealBloomPass(new THREE.Vector2(container.clientWidth, container.clientHeight), P.glint, P.glintRadius, P.glintThreshold);
  glint.materialHighPassFilter.fragmentShader = glint.materialHighPassFilter.fragmentShader.replace(
    'gl_FragColor = mix( outputColor, texel, alpha );',
'float mxc = max(texel.r, max(texel.g, texel.b)); float sat = (mxc - min(texel.r, min(texel.g, texel.b))) / max(mxc, 1e-4);\n' +
    '      alpha *= 1.0 - smoothstep(0.3, 0.55, sat); gl_FragColor = mix( outputColor, vec4(texel.rgb, 1.0), alpha );');
  glint.materialHighPassFilter.needsUpdate = true;
  // halo corto: casi todo el peso en los niveles finos (destello nítido, sin velo sobre el oro)
  const setGlintFactors = () => { glint.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.55, 0.18, 0.04, 0.0]; };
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
      if (gm.defines.BOUNCES !== P.bounces) { gm.defines.BOUNCES = P.bounces; gm.needsUpdate = true; }
    }
    goldMat.roughness = P.goldRoughness; aoU.value = P.goldAO; accum.reset();
    bgU.bgCenter.value = lin(P.bgCenter).multiplyScalar(P.bgBrightness); bgU.bgEdge.value = lin(P.bgEdge).multiplyScalar(P.bgBrightness); bgU.bgSolid.value = lin(P.bgSolid).multiplyScalar(P.bgBrightness);
    bloom.strength = P.bloom; bloom.threshold = P.bloomThreshold;
    glint.strength = P.glint; glint.threshold = P.glintThreshold; glint.radius = 0; setGlintFactors();
    vignette.uniforms.amount.value = P.vignette;
    controls.autoRotate = autoRotate;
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
    vignette.uniforms.aspect.value = a; accum.reset();
  }
  resize();
  let rw = container.clientWidth, rh = container.clientHeight;
  const ro = new ResizeObserver(() => {
    if (container.clientWidth === rw && container.clientHeight === rh) return;
    rw = container.clientWidth; rh = container.clientHeight; resize();
  });
  ro.observe(container);

  let running = true;
  const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; });
  io.observe(container);
  let firstFrame = false;
  // Compila todos los shaders antes del primer fotograma (sin tirones al empezar)
  if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera);
  const clock = new THREE.Clock();
  // Quieto: se acumulan fotogramas con desplazamiento subpíxel (Halton 2,3) = supersampling progresivo.
  // Al converger (ACCUM_FRAMES) se deja de renderizar: cero GPU con la cámara quieta.
  // En movimiento: MSAA normal y resolución adaptativa según el tiempo de fotograma.
  const ACCUM_FRAMES = 48;
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  let moving = true, lastChange = performance.now(), lastT = performance.now(), frame = 0, dir = 0, prevTh = 0;
  controls.addEventListener('change', () => { moving = true; lastChange = performance.now(); accum.reset(); });
  function setPR(p) { renderer.setPixelRatio(p); composer.setPixelRatio(p); resize(); }

  // Calentamiento (web, 07-12-2026): antes de enseñar el visor se renderizan ~60 fotogramas ocultos girando,
  // se mide el tiempo por fotograma y se fija la resolución UNA vez. Así el primer giro del usuario ya va fluido
  // (antes la resolución adaptativa reasignaba ~12 render targets y reiniciaba el TAA justo al empezar a mover).
  const WARM_FRAMES = 60;
  let warm = 0;
  const camStart = camera.position.clone();
  let autoRotateWas = false;   // el calentamiento gira; al acabar se vuelve al encuadre del póster
  const warmDts = [];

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
  }
  renderer.setAnimationLoop(() => {
    if (!running || document.hidden) return;
    const now = performance.now(), dt = now - lastT; lastT = now;
    // autorrotación de ida y vuelta entre los dos topes
    if (controls.autoRotate) {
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
    controls.update(clock.getDelta());
    if (controls.autoRotate) { let t2 = controls.getAzimuthalAngle(); if (t2 < 0) t2 += 2 * Math.PI; if (Math.abs(t2 - prevTh) > 1e-6) dir = Math.sign(t2 - prevTh); }
    if (warm < WARM_FRAMES) {
      // fotogramas de calentamiento: siempre en modo movimiento (TAA) salvo los 4 últimos (acumulación)
      warm++;
      if (warm > 15 && warm <= WARM_FRAMES - 4) warmDts.push(dt);
      if (warm === WARM_FRAMES - 4) {
        const avg = warmDts.reduce((a, b) => a + b, 0) / Math.max(1, warmDts.length);
        if (avg > 30) setPR(Math.max(0.75, maxPR * 0.6));
        else if (avg > 22) setPR(Math.max(0.75, maxPR * 0.75));
        else if (avg > 18) setPR(Math.max(0.75, maxPR * 0.88));
        autoRotateWas = controls.autoRotate; controls.autoRotate = false;
        controls._sphericalDelta?.set(0, 0, 0);   // sin inercia acumulada del giro de calentamiento
        camera.position.copy(camStart); controls.update(0);
      }
      if (warm <= WARM_FRAMES - 4) { moving = true; lastChange = now; } else { moving = false; }
    } else if (moving && now - lastChange > 120) { moving = false; accum.reset(); }
    if (!moving && accum.count >= ACCUM_FRAMES) return;
    accum.enabled = !moving;
    taa.enabled = moving && P.taa;
    const w = renderer.domElement.width, h = renderer.domElement.height;
    camera.updateMatrixWorld();
    taa.setPrev(camera);                                    // matrices sin jitter (para el fotograma siguiente)
    if (!moving || P.taa) {
      const k = moving ? (frame % 8) + 1 : accum.count + 1;
      camera.setViewOffset(w, h, halton(k, 2) - 0.5, halton(k, 3) - 0.5, w, h);
    }
    taa.setCurrent(camera);
    composer.render();
    taa.commit();
    camera.clearViewOffset();
    frame++;
    if (!firstFrame && warm >= WARM_FRAMES) { firstFrame = true; controls.autoRotate = autoRotateWas; moving = true; lastChange = now; accum.reset(); onFirstFrame?.(); }
  });

  function dispose() {
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect(); controls.dispose();
    container.removeEventListener('wheel', onWheelCapture, { capture: true });
    renderer.domElement.removeEventListener('pointerdown', onPointerDownCapture, { capture: true });
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    metalRT?.dispose(); cubeRT.dispose(); pmrem.dispose(); hdr.dispose(); floorTex.dispose();
    composer.dispose?.(); renderer.dispose(); renderer.forceContextLoss();
    renderer.domElement.remove();
  }

  const converged = () => accum.count >= ACCUM_FRAMES;
  return { P, applyParams, renderer, scene, camera, controls, composer, jewel, dispose, converged, zoomBy };
}
