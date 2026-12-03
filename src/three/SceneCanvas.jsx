/**
 * BELQORA — 3D SCENE
 * ---------------------------------------------------------------------------
 * A single persistent WebGL layer sitting behind the DOM. It reproduces the
 * reference design's "Dual-Horizon" idea in real time:
 *
 *   · a shader sky that grades from deep navy (upper-left) through cerulean
 *     (upper-right) down to a warm sunset band at the horizon line
 *   · a mirrored reflective ground plane that catches the sunset
 *   · drifting cloud billboards
 *   · the Belqora brand mark itself as a 3D particle field
 *   · a network constellation representing the 101-product ecosystem
 *   · a parallax dust field
 *
 * The camera responds to pointer position, page scroll, and — critically —
 * performs a cinematic warp whenever the route changes.
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { loadBrandParticles, subsample, lift } from './brandParticles';

/* ------------------------------------------------------------------ utils */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function radialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function cloudTexture() {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  // stack of soft ellipses forming a cumulus silhouette
  const blobs = [
    [0.18, 0.62, 0.14, 0.3],
    [0.32, 0.5, 0.17, 0.4],
    [0.47, 0.42, 0.2, 0.5],
    [0.63, 0.5, 0.17, 0.42],
    [0.78, 0.6, 0.14, 0.32],
    [0.5, 0.68, 0.3, 0.26],
    [0.4, 0.58, 0.26, 0.36],
  ];
  for (const [x, y, rx, ry] of blobs) {
    const g = ctx.createRadialGradient(x * w, y * h, 0, x * w, y * h, Math.max(rx * w, ry * h));
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.5, 'rgba(240,248,255,0.45)');
    g.addColorStop(1, 'rgba(230,242,255,0)');
    ctx.save();
    ctx.translate(x * w, y * h);
    ctx.scale(1, ry / rx);
    ctx.translate(-x * w, -y * h);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x * w, y * h, Math.max(rx * w, ry * h), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* --------------------------------------------------------------- shaders */
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTopLeft;
  uniform vec3 uTopRight;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSun;
  uniform vec3 uSunDir;
  uniform float uTime;

  void main() {
    vec3 d = normalize(vDir);
    float y = d.y;

    // horizontal bias: left (navy) → right (cerulean)
    float lateral = clamp(d.x * 0.5 + 0.5, 0.0, 1.0);
    lateral = smoothstep(0.0, 1.0, lateral);
    vec3 topCol = mix(uTopLeft, uTopRight, lateral);

    // warm sunset concentration toward the right-hand sun
    float sunSide = clamp(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))) * 0.5 + 0.5, 0.0, 1.0);
    vec3 horizonCol = mix(uHorizon * 0.82, uHorizon, pow(sunSide, 1.6));

    vec3 col;
    if (y >= 0.0) {
      col = mix(horizonCol, topCol, smoothstep(0.0, 0.62, y));
    } else {
      col = mix(horizonCol, uBottom, smoothstep(0.0, 0.42, -y));
    }

    // sun disc + halo
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += uSun * pow(sd, 900.0) * 2.4;
    col += uSun * pow(sd, 14.0) * 0.28;
    col += uSun * pow(sd, 3.0) * 0.06;

    // faint horizon glow band
    float band = exp(-pow(abs(y) * 26.0, 1.6));
    col += horizonCol * band * 0.22;

    // dithering to kill banding on wide gradients
    float n = fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.006;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const GROUND_VERT = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GROUND_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vPos;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uWarm;
  uniform float uTime;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x),
               mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y);
  }

  void main() {
    float dist = length(vPos.xz);
    float depth = clamp(dist / 900.0, 0.0, 1.0);

    vec3 col = mix(uHorizon, uBottom, pow(depth, 0.55));

    // warm sunset streaks reflecting the sun side
    float warm = smoothstep(0.75, 0.0, depth) * (0.5 + 0.5 * sin(vPos.x * 0.0022 + 1.2));
    col += uWarm * warm * 0.28 * (1.0 - depth);

    // slow ripple lines
    float rip = sin(vPos.x * 0.035 + uTime * 0.5) * cos(vPos.z * 0.028 - uTime * 0.36);
    col += uWarm * max(rip, 0.0) * 0.035 * (1.0 - depth);

    // sun reflection column
    float col_m = exp(-pow(vPos.x * 0.0042, 2.0));
    col += uWarm * col_m * 0.32 * (1.0 - depth);

    // fade into fog at the far edge
    col = mix(col, uHorizon * 0.9, smoothstep(0.55, 1.0, depth));

    float n = fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.008;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ------------------------------------------------------- page-specific look */
export const SCENE_MODES = {
  home: {
    sky: { topLeft: '#03142f', topRight: '#2f8ad9', horizon: '#ff9a4d', bottom: '#0a1f4d' },
    sun: '#ffd9a8',
    mark: 1.0,
    network: 1.0,
    camera: [0, 0.6, 13],
  },
  products: {
    sky: { topLeft: '#04122c', topRight: '#1f6fb8', horizon: '#4fd6e8', bottom: '#081a3f' },
    sun: '#bff3ff',
    mark: 0.55,
    network: 1.7,
    camera: [0, 0.2, 12],
  },
  ai: {
    sky: { topLeft: '#0a0a2e', topRight: '#5b3fb8', horizon: '#e879f9', bottom: '#120a3a' },
    sun: '#f7c8ff',
    mark: 1.25,
    network: 0.7,
    camera: [0, 1.2, 11.5],
  },
  portals: {
    sky: { topLeft: '#031c33', topRight: '#2a8fb0', horizon: '#7cc2f0', bottom: '#06203f' },
    sun: '#d8f2ff',
    mark: 0.72,
    network: 1.3,
    camera: [0, 0.4, 14],
  },
  generic: {
    sky: { topLeft: '#04142e', topRight: '#2b78c4', horizon: '#ff9a4d', bottom: '#0a1f4d' },
    sun: '#ffd9a8',
    mark: 0.9,
    network: 1.0,
    camera: [0, 0.5, 13],
  },
};

function modeFor(pathname) {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/products')) return 'products';
  if (pathname.startsWith('/ai-innovation')) return 'ai';
  if (pathname.startsWith('/portals')) return 'portals';
  return 'generic';
}

/* =================================================================== */
export default function SceneCanvas({ pathname }) {
  const mountRef = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      return undefined;
    }
    if (!renderer.getContext()) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1f4d, 0.011);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      3000
    );
    camera.position.set(0, 0.6, 13);

    /* ------------------------------------------------------------ sky */
    const skyUniforms = {
      uTopLeft: { value: new THREE.Color('#03142f') },
      uTopRight: { value: new THREE.Color('#2f8ad9') },
      uHorizon: { value: new THREE.Color('#ff9a4d') },
      uBottom: { value: new THREE.Color('#0a1f4d') },
      uSun: { value: new THREE.Color('#ffd9a8') },
      uSunDir: { value: new THREE.Vector3(0.72, 0.12, -0.68).normalize() },
      uTime: { value: 0 },
    };
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(1400, 48, 32),
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        uniforms: skyUniforms,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      })
    );
    scene.add(sky);

    /* --------------------------------------------------------- ground */
    const groundUniforms = {
      uHorizon: { value: new THREE.Color('#ff9a4d') },
      uBottom: { value: new THREE.Color('#0a1f4d') },
      uWarm: { value: new THREE.Color('#ffb877') },
      uTime: { value: 0 },
    };
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(2600, 2600, 1, 1),
      new THREE.ShaderMaterial({
        vertexShader: GROUND_VERT,
        fragmentShader: GROUND_FRAG,
        uniforms: groundUniforms,
        fog: false,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -6;
    scene.add(ground);

    /* --------------------------------------------------------- clouds */
    const cloudTex = cloudTexture();
    const clouds = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.5,
      color: 0xffffff,
      blending: THREE.NormalBlending,
      fog: false,
    });
    const cloudData = [];
    for (let i = 0; i < 18; i++) {
      const s = 26 + Math.random() * 74;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.5), cloudMat.clone());
      m.position.set(
        (Math.random() - 0.5) * 420,
        6 + Math.random() * 78,
        -60 - Math.random() * 420
      );
      m.material.opacity = 0.16 + Math.random() * 0.36;
      m.renderOrder = -1;
      clouds.add(m);
      cloudData.push({ m, speed: 0.6 + Math.random() * 2.4, baseX: m.position.x });
    }
    scene.add(clouds);

    /* ---------------------------------------------- brand particle mark */
    /* The Belqora mark itself — sampled from the supplied brand artwork and
       rendered as a 3D particle field where the sphere used to be.          */
    const brandMark = {
      group: new THREE.Group(),
      points: null,
      glow: null,
      base: null,
      vel: null,
      count: 0,
      ready: false,
    };
    brandMark.group.position.set(4.0, 1.85, -1.5);
    scene.add(brandMark.group);

    loadBrandParticles()
      .then((brand) => {
        const picked = subsample(brand.points, 4200, brand);
        const n = picked.length;
        const S = 2.75;
        const positions = new Float32Array(n * 3);
        const colors = new Float32Array(n * 3);
        const base = new Float32Array(n * 3);
        const vel = new Float32Array(n * 3);

        picked.forEach((p, i) => {
          const x = (p.u - 0.5) * brand.aspect * S;
          const y = (0.5 - p.v) * S;
          const z = (Math.random() - 0.5) * 0.3;
          positions.set([x, y, z], i * 3);
          base.set([x, y, z], i * 3);
          const [r, g, b] = lift(p.r, p.g, p.b, 0.08);
          colors.set([r, g, b], i * 3);
        });

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const solid = new THREE.Points(
          geo,
          new THREE.PointsMaterial({
            size: 0.062,
            vertexColors: true,
            transparent: true,
            opacity: 0.95,
            depthWrite: false,
            sizeAttenuation: true,
          })
        );
        const glow = new THREE.Points(
          geo,
          new THREE.PointsMaterial({
            size: 0.13,
            vertexColors: true,
            transparent: true,
            opacity: 0.07,
            depthWrite: false,
            sizeAttenuation: true,
            blending: THREE.AdditiveBlending,
          })
        );

        brandMark.group.add(glow);
        brandMark.group.add(solid);
        brandMark.points = solid;
        brandMark.glow = glow;
        brandMark.base = base;
        brandMark.vel = vel;
        brandMark.count = n;
        brandMark.ready = true;
      })
      .catch(() => {
        /* if the brand asset cannot be read the scene simply has no mark */
      });

    /* ------------------------------------------------- network constellation */
    const network = new THREE.Group();
    network.position.set(-4.2, -0.8, -9);
    const N = 92;
    const positions = new Float32Array(N * 3);
    const nodePts = [];
    for (let i = 0; i < N; i++) {
      const r = 3.2 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const p = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.55,
        r * Math.sin(phi) * Math.sin(theta)
      );
      positions.set([p.x, p.y, p.z], i * 3);
      nodePts.push(p);
    }
    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const netPts = new THREE.Points(
      netGeo,
      new THREE.PointsMaterial({
        size: 0.12,
        color: 0x9fd8ff,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    network.add(netPts);

    const linkPos = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        if (nodePts[i].distanceTo(nodePts[j]) < 2.5) {
          linkPos.push(nodePts[i].x, nodePts[i].y, nodePts[i].z);
          linkPos.push(nodePts[j].x, nodePts[j].y, nodePts[j].z);
        }
      }
    }
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPos, 3));
    const links = new THREE.LineSegments(
      linkGeo,
      new THREE.LineBasicMaterial({
        color: 0x4aa3e6,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    network.add(links);
    scene.add(network);

    /* ---------------------------------------------------------- dust */
    const dustTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
    const DUST = 1400;
    const dustPos = new Float32Array(DUST * 3);
    const dustCol = new Float32Array(DUST * 3);
    const c1 = new THREE.Color('#bfe6ff');
    const c2 = new THREE.Color('#e0c4ff');
    for (let i = 0; i < DUST; i++) {
      dustPos.set(
        [
          (Math.random() - 0.5) * 70,
          (Math.random() - 0.45) * 34,
          -8 - Math.random() * 52,
        ],
        i * 3
      );
      const c = c1.clone().lerp(c2, Math.random());
      dustCol.set([c.r, c.g, c.b], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        size: 0.16,
        map: dustTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    scene.add(dust);

    /* --------------------------------------------------------- lights */
    const key = new THREE.DirectionalLight(0xffe6c4, 2.1);
    key.position.set(6, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6fd0ff, 1.5);
    rim.position.set(-8, 2, -7);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0x4a78b8, 0.75));

    /* ------------------------------------------------------- controls */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    /* -------------------------------------------------- mode blending */
    const target = { mark: 1, network: 1, camY: 0.6, camZ: 13, camX: 0 };
    const current = { ...target };
    const skyTarget = {
      topLeft: new THREE.Color(),
      topRight: new THREE.Color(),
      horizon: new THREE.Color(),
      bottom: new THREE.Color(),
      sun: new THREE.Color(),
    };

    function applyMode(mode, instant = false) {
      const m = SCENE_MODES[mode] || SCENE_MODES.generic;
      skyTarget.topLeft.set(m.sky.topLeft);
      skyTarget.topRight.set(m.sky.topRight);
      skyTarget.horizon.set(m.sky.horizon);
      skyTarget.bottom.set(m.sky.bottom);
      skyTarget.sun.set(m.sun);
      target.mark = m.mark;
      target.network = m.network;
      target.camY = m.camera[1];
      target.camZ = m.camera[2];
      target.camX = m.camera[0];
      if (instant) {
        skyUniforms.uTopLeft.value.copy(skyTarget.topLeft);
        skyUniforms.uTopRight.value.copy(skyTarget.topRight);
        skyUniforms.uHorizon.value.copy(skyTarget.horizon);
        skyUniforms.uBottom.value.copy(skyTarget.bottom);
        skyUniforms.uSun.value.copy(skyTarget.sun);
        groundUniforms.uHorizon.value.copy(skyTarget.horizon);
        groundUniforms.uBottom.value.copy(skyTarget.bottom);
        groundUniforms.uWarm.value.copy(skyTarget.sun);
        Object.assign(current, target);
      }
    }
    applyMode(modeFor(window.location.pathname), true);

    /* ------------------------------------------------- warp transition */
    const warp = { t: 1, dir: 1, active: false };
    function triggerWarp() {
      if (reduced) return;
      warp.t = 0;
      warp.active = true;
    }
    stateRef.current = { triggerWarp, applyMode };

    /* ----------------------------------------------------- render loop */
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();
    const tmpVec2 = new THREE.Vector3();
    let raf = 0;

    function frame() {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      // eased blend toward the current page mode
      const k = 1 - Math.pow(0.0015, dt);
      current.mark = lerp(current.mark, target.mark, k);
      current.network = lerp(current.network, target.network, k);
      current.camY = lerp(current.camY, target.camY, k);
      current.camZ = lerp(current.camZ, target.camZ, k);
      current.camX = lerp(current.camX, target.camX, k);

      skyUniforms.uTopLeft.value.lerp(skyTarget.topLeft, k);
      skyUniforms.uTopRight.value.lerp(skyTarget.topRight, k);
      skyUniforms.uHorizon.value.lerp(skyTarget.horizon, k);
      skyUniforms.uBottom.value.lerp(skyTarget.bottom, k);
      skyUniforms.uSun.value.lerp(skyTarget.sun, k);
      groundUniforms.uHorizon.value.lerp(skyTarget.horizon, k);
      groundUniforms.uBottom.value.lerp(skyTarget.bottom, k);
      groundUniforms.uWarm.value.lerp(skyTarget.sun, k);
      skyUniforms.uTime.value = t;
      groundUniforms.uTime.value = t;

      // pointer parallax
      pointer.x = lerp(pointer.x, pointer.tx, 1 - Math.pow(0.002, dt));
      pointer.y = lerp(pointer.y, pointer.ty, 1 - Math.pow(0.002, dt));

      // scroll dolly
      const scrollNorm = clamp(scrollY / Math.max(window.innerHeight, 1), 0, 3);

      // warp progress (0 → 1)
      if (warp.active) {
        warp.t = Math.min(1, warp.t + dt * 1.35);
        if (warp.t >= 1) warp.active = false;
      }
      const wt = warp.t;
      const warpEase = wt < 0.5 ? 4 * wt * wt * wt : 1 - Math.pow(-2 * wt + 2, 3) / 2;
      // during warp: camera lunges forward then settles back
      const warpPush = Math.sin(Math.PI * wt) * 3.4;

      camera.position.x = current.camX + pointer.x * 1.5;
      camera.position.y = current.camY - pointer.y * 0.85 - scrollNorm * 1.1;
      camera.position.z = current.camZ + scrollNorm * 2.2 - warpPush;
      // The look-at target sits ABOVE the camera so the horizon line renders
      // below the vertical centre — the "dual horizon" composition.
      camera.lookAt(
        current.camX * 0.4 + pointer.x * 0.35,
        1.35 - scrollNorm * 0.5,
        -6
      );
      camera.fov = lerp(camera.fov, 46 + scrollNorm * 4 + Math.sin(Math.PI * wt) * 12, 0.12);
      camera.updateProjectionMatrix();

      // brand mark motion
      const mScale = current.mark;
      brandMark.group.scale.setScalar(Math.max(mScale, 0.0001));
      brandMark.group.visible = mScale > 0.02;
      brandMark.group.position.x = lerp(
        brandMark.group.position.x,
        4.0 + pointer.x * 0.7,
        0.04
      );
      brandMark.group.position.y = 1.85 + Math.sin(t * 0.55) * 0.22 - pointer.y * 0.3;

      /* The mark lives on a plane that turns to face the viewer, so it always
         reads as the Belqora mark instead of a perspective smear. A small
         residual tilt keeps the field feeling dimensional. */
      const gx = brandMark.group.position.x;
      const gz = brandMark.group.position.z;
      const yaw = Math.atan2(camera.position.x - gx, camera.position.z - gz);
      brandMark.group.rotation.y = yaw + Math.sin(t * 0.24) * 0.13;
      brandMark.group.rotation.x = Math.sin(t * 0.19) * 0.05 - pointer.y * 0.04;
      brandMark.group.rotation.z = Math.sin(t * 0.16) * 0.035;

      if (brandMark.ready && brandMark.points) {
        const pos = brandMark.points.geometry.attributes.position;
        const arr = pos.array;
        const base = brandMark.base;
        const vel = brandMark.vel;
        const n = brandMark.count;

        // project the cursor into the mark's local space so it can push particles
        let localX = 999;
        let localY = 999;
        tmpVec.set(pointer.x, pointer.y, 0.5).unproject(camera);
        tmpVec.sub(camera.position).normalize();
        const dz = brandMark.group.position.z - camera.position.z;
        if (Math.abs(tmpVec.z) > 0.001) {
          tmpVec.multiplyScalar(dz / tmpVec.z).add(camera.position);
          tmpVec2.copy(tmpVec);
          brandMark.group.worldToLocal(tmpVec2);
          localX = tmpVec2.x;
          localY = tmpVec2.y;
        }

        const R = 1.35;
        const R2 = R * R;
        for (let i = 0; i < n; i++) {
          const i3 = i * 3;
          let ax = (base[i3] - arr[i3]) * 0.06;
          let ay = (base[i3 + 1] - arr[i3 + 1]) * 0.06;
          let az = (base[i3 + 2] - arr[i3 + 2]) * 0.06;

          // idle shimmer through the depth of the field
          az += Math.sin(t * 0.9 + i * 0.13) * 0.0026;

          const dx = arr[i3] - localX;
          const dy = arr[i3 + 1] - localY;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) ** 2 * 0.55;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }

          vel[i3] = (vel[i3] + ax) * 0.9;
          vel[i3 + 1] = (vel[i3 + 1] + ay) * 0.9;
          vel[i3 + 2] = (vel[i3 + 2] + az) * 0.9;
          arr[i3] += vel[i3];
          arr[i3 + 1] += vel[i3 + 1];
          arr[i3 + 2] += vel[i3 + 2];
        }
        pos.needsUpdate = true;

        brandMark.points.material.opacity = 0.9 + Math.sin(t * 1.4) * 0.07;
        brandMark.glow.material.opacity = 0.06 + Math.sin(t * 1.1) * 0.025;
      }

      // network motion
      const nScale = current.network;
      network.scale.setScalar(Math.max(nScale, 0.0001));
      network.visible = nScale > 0.02;
      network.rotation.y = t * 0.045 + pointer.x * 0.12;
      network.rotation.x = Math.sin(t * 0.2) * 0.08 - pointer.y * 0.08;
      network.position.y = -0.8 + Math.sin(t * 0.35) * 0.3;
      netPts.rotation.z = -t * 0.03;
      links.material.opacity = 0.1 + Math.sin(t * 0.9) * 0.06;

      // clouds drift
      cloudData.forEach((c) => {
        c.m.position.x = c.baseX + Math.sin(t * 0.02 * c.speed) * 40;
        c.m.lookAt(camera.position.x, c.m.position.y, camera.position.z);
      });

      // dust drift
      dust.position.y = ((t * 0.32) % 34) - 12;
      dust.rotation.y = t * 0.014;

      renderer.render(scene, camera);
    }

    if (!reduced) frame();
    else {
      // static first frame for reduced motion
      renderer.render(scene, camera);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      dustTex.dispose();
      cloudTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // route changes → apply mode + trigger the cinematic warp
  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    s.applyMode(modeFor(pathname));
    s.triggerWarp();
  }, [pathname]);

  return <div ref={mountRef} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0 }} />;
}
