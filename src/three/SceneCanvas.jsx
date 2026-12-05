/**
 * BELQORA — 3D CURSOR-REACTIVE PARTICLE LAYER
 * ---------------------------------------------------------------------------
 * A transparent WebGL layer sitting directly over the global DualHorizonBackdrop.
 * Renders:
 *   · the Belqora brand mark as a high-density 3D particle field sampled from
 *     the official mark, with pixel-accurate cursor repulsion, swirl, Z-depth
 *     lift, and dynamic cyan-lavender luminescence flare on cursor movement
 *   · subtle floating sunlit dust motes
 *   · a delicate constellation network for ecosystem depth
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { loadBrandParticles, subsample, lift } from './brandParticles';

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

export const SCENE_MODES = {
  home: {
    mark: 0.64,
    markPos: [5.35, 2.35, -1.6],
    network: 0.45,
    camera: [0, 0.5, 13],
  },
  products: {
    mark: 0.92,
    markPos: [4.85, 1.45, -1.1],
    network: 0.75,
    camera: [0, 0.4, 12.5],
  },
  ai: {
    mark: 1.0,
    markPos: [4.85, 1.45, -0.9],
    network: 0.6,
    camera: [0, 0.6, 12],
  },
  portals: {
    mark: 0.9,
    markPos: [4.85, 1.45, -1.1],
    network: 0.7,
    camera: [0, 0.4, 13],
  },
  generic: {
    mark: 0.92,
    markPos: [4.85, 1.45, -1.1],
    network: 0.55,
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
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }
    if (!renderer.getContext()) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.set(0, 0.5, 13);

    const particleTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');

    /* ---------------------------------------------- brand particle mark */
    const brandMark = {
      group: new THREE.Group(),
      points: null,
      glow: null,
      base: null,
      baseColors: null,
      vel: null,
      count: 0,
      ready: false,
      pulse: 0,
    };
    brandMark.group.position.set(4.25, 1.72, -1.2);
    scene.add(brandMark.group);

    loadBrandParticles()
      .then((brand) => {
        const picked = subsample(brand.points, 5000, brand);
        const n = picked.length;
        const S = 2.65;
        const positions = new Float32Array(n * 3);
        const colors = new Float32Array(n * 3);
        const baseColors = new Float32Array(n * 3);
        const base = new Float32Array(n * 3);
        const vel = new Float32Array(n * 3);

        picked.forEach((p, i) => {
          const x = (p.u - 0.5) * brand.aspect * S;
          const y = (0.5 - p.v) * S;
          const z = (Math.random() - 0.5) * 0.24;
          positions.set([x, y, z], i * 3);
          base.set([x, y, z], i * 3);
          const [r, g, b] = lift(p.r, p.g, p.b, 0.1);
          colors.set([r, g, b], i * 3);
          baseColors.set([r, g, b], i * 3);
        });

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const solid = new THREE.Points(
          geo,
          new THREE.PointsMaterial({
            size: 0.085,
            map: particleTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.94,
            depthWrite: false,
            sizeAttenuation: true,
          })
        );
        const glow = new THREE.Points(
          geo,
          new THREE.PointsMaterial({
            size: 0.21,
            map: particleTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.16,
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
        brandMark.baseColors = baseColors;
        brandMark.vel = vel;
        brandMark.count = n;
        brandMark.ready = true;
      })
      .catch(() => {});

    /* ------------------------------------------------- network constellation */
    const network = new THREE.Group();
    network.position.set(-4.6, -1.2, -10);
    const N = 72;
    const positions = new Float32Array(N * 3);
    const nodePts = [];
    for (let i = 0; i < N; i++) {
      const r = 3.0 + Math.random() * 3.2;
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
        size: 0.11,
        map: particleTex,
        color: 0xa5e4ff,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    network.add(netPts);

    const linkPos = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        if (nodePts[i].distanceTo(nodePts[j]) < 2.35) {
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
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    network.add(links);
    scene.add(network);

    /* ---------------------------------------------------------- dust */
    const DUST = 900;
    const dustPos = new Float32Array(DUST * 3);
    const dustCol = new Float32Array(DUST * 3);
    const c1 = new THREE.Color('#c8ecff');
    const c2 = new THREE.Color('#e9d5ff');
    for (let i = 0; i < DUST; i++) {
      dustPos.set(
        [
          (Math.random() - 0.5) * 62,
          (Math.random() - 0.45) * 32,
          -6 - Math.random() * 44,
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
        size: 0.14,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    scene.add(dust);

    /* ------------------------------------------------------- controls */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, speed: 0 };
    const onPointer = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      const dx = nx - pointer.tx;
      const dy = ny - pointer.ty;
      pointer.speed = Math.min(1.5, Math.hypot(dx, dy) * 8);
      pointer.tx = nx;
      pointer.ty = ny;
    };
    const onPointerDown = () => {
      brandMark.pulse = 1.0;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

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
    const target = {
      mark: 0.78,
      markX: 4.25,
      markY: 1.72,
      markZ: -1.2,
      network: 0.45,
      camY: 0.5,
      camZ: 13,
      camX: 0,
    };
    const current = { ...target };

    function applyMode(mode, instant = false) {
      const m = SCENE_MODES[mode] || SCENE_MODES.generic;
      target.mark = m.mark;
      target.markX = m.markPos[0];
      target.markY = m.markPos[1];
      target.markZ = m.markPos[2];
      target.network = m.network;
      target.camY = m.camera[1];
      target.camZ = m.camera[2];
      target.camX = m.camera[0];
      if (instant) Object.assign(current, target);
    }
    applyMode(modeFor(window.location.pathname), true);

    /* ------------------------------------------------- warp transition */
    const warp = { t: 1, active: false };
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

      const k = 1 - Math.pow(0.0015, dt);
      current.mark = lerp(current.mark, target.mark, k);
      current.markX = lerp(current.markX, target.markX, k);
      current.markY = lerp(current.markY, target.markY, k);
      current.markZ = lerp(current.markZ, target.markZ, k);
      current.network = lerp(current.network, target.network, k);
      current.camY = lerp(current.camY, target.camY, k);
      current.camZ = lerp(current.camZ, target.camZ, k);
      current.camX = lerp(current.camX, target.camX, k);

      pointer.x = lerp(pointer.x, pointer.tx, 1 - Math.pow(0.001, dt));
      pointer.y = lerp(pointer.y, pointer.ty, 1 - Math.pow(0.001, dt));
      pointer.speed = lerp(pointer.speed, 0, 0.08);
      brandMark.pulse = lerp(brandMark.pulse, 0, 0.08);

      const scrollNorm = clamp(scrollY / Math.max(window.innerHeight, 1), 0, 3);

      if (warp.active) {
        warp.t = Math.min(1, warp.t + dt * 1.45);
        if (warp.t >= 1) warp.active = false;
      }
      const wt = warp.t;
      const warpPush = Math.sin(Math.PI * wt) * 2.8;

      camera.position.x = current.camX + pointer.x * 0.9;
      camera.position.y = current.camY - pointer.y * 0.55;
      camera.position.z = current.camZ - warpPush;
      camera.lookAt(current.camX * 0.35 + pointer.x * 0.25, 0.85, -6);
      camera.fov = lerp(camera.fov, 46 + Math.sin(Math.PI * wt) * 10, 0.12);
      camera.updateProjectionMatrix();

      // Responsive placement on narrower viewports
      const narrow = window.innerWidth < 960;
      const scrollScaleBoost = clamp(scrollNorm * 0.16, 0, 0.22);
      const mScale = (narrow ? current.mark * 0.65 : current.mark) + scrollScaleBoost;
      brandMark.group.scale.setScalar(Math.max(mScale, 0.0001));
      brandMark.group.visible = mScale > 0.02;

      const baseX = narrow ? 1.85 : current.markX;
      const baseY = narrow ? 2.55 : current.markY - clamp(scrollNorm * 0.65, 0, 0.9);
      brandMark.group.position.x = lerp(
        brandMark.group.position.x,
        baseX + pointer.x * 0.55,
        0.06
      );
      brandMark.group.position.y = lerp(
        brandMark.group.position.y,
        baseY + Math.sin(t * 0.7) * 0.16 - pointer.y * 0.28,
        0.06
      );
      brandMark.group.position.z = lerp(brandMark.group.position.z, current.markZ, 0.06);

      const gx = brandMark.group.position.x;
      const gz = brandMark.group.position.z;
      const yaw = Math.atan2(camera.position.x - gx, camera.position.z - gz);
      brandMark.group.rotation.y = yaw + Math.sin(t * 0.35) * 0.14 + pointer.x * 0.22;
      brandMark.group.rotation.x = Math.sin(t * 0.24) * 0.06 - pointer.y * 0.16;
      brandMark.group.rotation.z = Math.sin(t * 0.2) * 0.04;

      if (brandMark.ready && brandMark.points) {
        const pos = brandMark.points.geometry.attributes.position;
        const col = brandMark.points.geometry.attributes.color;
        const arr = pos.array;
        const colArr = col.array;
        const base = brandMark.base;
        const baseCols = brandMark.baseColors;
        const vel = brandMark.vel;
        const n = brandMark.count;

        // Project cursor accurately into mark's local space (negate pointer.y for NDC!)
        let localX = 999;
        let localY = 999;
        tmpVec.set(pointer.x, -pointer.y, 0.5).unproject(camera);
        tmpVec.sub(camera.position).normalize();
        const dz = brandMark.group.position.z - camera.position.z;
        if (Math.abs(tmpVec.z) > 0.001) {
          tmpVec.multiplyScalar(dz / tmpVec.z).add(camera.position);
          tmpVec2.copy(tmpVec);
          brandMark.group.worldToLocal(tmpVec2);
          localX = tmpVec2.x;
          localY = tmpVec2.y;
        }

        const R = 2.05;
        const R2 = R * R;
        const boost = 1 + pointer.speed * 0.65 + brandMark.pulse * 1.4;

        for (let i = 0; i < n; i++) {
          const i3 = i * 3;
          let ax = (base[i3] - arr[i3]) * 0.065;
          let ay = (base[i3 + 1] - arr[i3 + 1]) * 0.065;
          let az = (base[i3 + 2] - arr[i3 + 2]) * 0.065;

          // Breathing shimmer
          az += Math.sin(t * 1.2 + i * 0.15) * 0.003;

          const dx = arr[i3] - localX;
          const dy = arr[i3 + 1] - localY;
          const d2 = dx * dx + dy * dy;
          let heat = 0;

          if (d2 < R2 && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const falloff = (1 - d / R) ** 2;
            heat = falloff;
            const f = falloff * 0.72 * boost;
            const nx = dx / d;
            const ny = dy / d;
            // Radial push + subtle vortex swirl + Z pop toward viewer
            ax += (nx - ny * 0.55) * f;
            ay += (ny + nx * 0.55) * f;
            az += falloff * 0.42 * boost;
          }

          if (brandMark.pulse > 0.05) {
            const dist0 = Math.hypot(base[i3], base[i3 + 1]) + 0.001;
            ax += (base[i3] / dist0) * brandMark.pulse * 0.08;
            ay += (base[i3 + 1] / dist0) * brandMark.pulse * 0.08;
            heat = Math.max(heat, brandMark.pulse * 0.6);
          }

          vel[i3] = (vel[i3] + ax) * 0.87;
          vel[i3 + 1] = (vel[i3 + 1] + ay) * 0.87;
          vel[i3 + 2] = (vel[i3 + 2] + az) * 0.87;
          arr[i3] += vel[i3];
          arr[i3 + 1] += vel[i3 + 1];
          arr[i3 + 2] += vel[i3 + 2];

          // Luminous cyan-white flare when particles scatter near cursor
          const disp = Math.min(1, Math.hypot(arr[i3] - base[i3], arr[i3 + 1] - base[i3 + 1]) * 1.3);
          const glowMix = Math.min(1, Math.max(heat, disp) * 0.85);
          colArr[i3] = lerp(baseCols[i3], 0.62, glowMix);
          colArr[i3 + 1] = lerp(baseCols[i3 + 1], 0.96, glowMix);
          colArr[i3 + 2] = lerp(baseCols[i3 + 2], 1.0, glowMix);
        }
        pos.needsUpdate = true;
        col.needsUpdate = true;

        brandMark.points.material.opacity = lerp(
          0.9,
          0.26,
          clamp((scrollNorm - 0.35) / 0.55, 0, 1)
        ) + pointer.speed * 0.14;
        brandMark.glow.material.opacity =
          lerp(0.14, 0.05, clamp((scrollNorm - 0.35) / 0.55, 0, 1)) + pointer.speed * 0.08;
      }

      // Delicate network constellation fades in gently on scroll or interior pages
      const netVis = clamp(current.network * (pathname === '/' ? clamp(scrollNorm * 0.9, 0.12, 1) : 0.8), 0, 1);
      network.scale.setScalar(Math.max(netVis, 0.0001));
      network.visible = netVis > 0.04;
      network.rotation.y = t * 0.045 + pointer.x * 0.12;
      network.rotation.x = Math.sin(t * 0.2) * 0.08 - pointer.y * 0.08;
      netPts.rotation.z = -t * 0.03;
      links.material.opacity = 0.08 + Math.sin(t * 0.9) * 0.04;

      // Floating sunlit dust
      dust.position.y = ((t * 0.28) % 30) - 10;
      dust.rotation.y = t * 0.012 + pointer.x * 0.04;

      renderer.render(scene, camera);
    }

    if (!reduced) frame();
    else renderer.render(scene, camera);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    s.applyMode(modeFor(pathname));
    s.triggerWarp();
  }, [pathname]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}
    />
  );
}
