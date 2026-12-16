"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

/*
 * Helios port of the 21st.dev "geometric orb".
 * - Tailwind classes replaced by the plain .geo-orb class (styles/sections.css).
 * - `background: "transparent"` renders on a clear canvas so a light hero shows through.
 * - `colorEnd` blends the lines from `color` (bottom pole) to `colorEnd` (top pole).
 * - Depth fade now blends toward `fadeColor` (default: the background) instead of black,
 *   so the far side recedes into a light ground the same way it does into a dark one.
 *   Both blends run in sRGB (what the eye sees) and are converted to linear afterwards;
 *   blending in linear light makes every mix look washed out on a pale ground.
 * - `interactive: "auto"` drops orbit controls on touch screens, so the page still scrolls;
 *   zoom is off by default so the wheel scrolls the page, not the orb.
 * - With prefers-reduced-motion the orb draws one still frame.
 * The line maths is unchanged.
 */

/**
 * Configuration options for the geometric orb.
 * All fields are optional and fall back to sensible defaults.
 */
export type GeometricOrbConfig = {
  /** Number of latitude lines rendered on the sphere. @default 20 */
  numLines?: number;
  /** Radius of the sphere in world units. @default 1.5 */
  radius?: number;
  /** Duration in seconds for a full pole-to-pole animation cycle. @default 20 */
  speed?: number;
  /** Thickness of each line in pixels. @default 2 */
  lineWidth?: number;
  /** CSS colour for the lines (at the bottom pole when colorEnd is set). @default "#eeeeee" */
  color?: string;
  /** Optional second colour: lines blend toward it at the top pole. */
  colorEnd?: string | null;
  /** CSS colour for the canvas background, or "transparent". @default "#0a0a0a" */
  background?: string;
  /** Colour the far side of the orb fades toward. Defaults to the background (white if transparent). */
  fadeColor?: string | null;
  /** How far the back of the orb fades toward fadeColor, 0 (none) to 1. @default 0.85 */
  fadeStrength?: number;
  /** Intensity of the squiggle displacement on each line. @default 0.04 */
  squiggleAmount?: number;
  /** Wave frequency of the squiggle effect. Higher = more waves. @default 4 */
  squiggleFrequency?: number;
  /** Animation speed of the squiggle oscillation. @default 2 */
  squiggleSpeed?: number;
  /** Number of points around the full circle. Higher = smoother curves + finer depth-fade. @default 96 */
  pointsPerLine?: number;
  /** Whether scroll-to-zoom is enabled. Off by default so the wheel keeps scrolling the page. @default false */
  enableZoom?: boolean;
  /** Whether click-and-drag panning is enabled. @default false */
  enablePan?: boolean;
  /** Minimum camera distance (closest zoom). @default 2 */
  minDistance?: number;
  /** Maximum camera distance (farthest zoom). @default 20 */
  maxDistance?: number;
  /** Drag to rotate. "auto" turns it off on touch-first devices. @default "auto" */
  interactive?: boolean | "auto";
  /** Slow idle turn of the camera around the orb. @default false */
  autoRotate?: boolean;
};

/** sRGB channel (0..1) to linear, the standard transfer curve (three 0.187 no longer exports one). */
const toLinear = (c: number) => (c < 0.04045 ? c * 0.0773993808 : Math.pow(c * 0.9478672986 + 0.0521327014, 2.4));

const defaults: Required<GeometricOrbConfig> = {
  numLines: 20,
  radius: 1.5,
  speed: 20,
  lineWidth: 2,
  color: "#eeeeee",
  colorEnd: null,
  background: "#0a0a0a",
  fadeColor: null,
  fadeStrength: 0.85,
  squiggleAmount: 0.04,
  squiggleFrequency: 4,
  squiggleSpeed: 2,
  pointsPerLine: 96,
  enableZoom: false,
  enablePan: false,
  minDistance: 2,
  maxDistance: 20,
  interactive: "auto",
  autoRotate: false,
};


function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

/** One batched draw, reusable GPU buffers, and a visibility-aware 30 fps loop. */
export function GeometricOrb({ config: overrides, className = "" }: { config?: GeometricOrbConfig; className?: string }) {
  const configKey = JSON.stringify(overrides);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const config = useMemo(() => ({ ...defaults, ...overrides }), [configKey]);
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const coarse = useMedia("(pointer: coarse)");
  const transparent = config.background === "transparent";
  const interactive = config.interactive === "auto" ? !coarse : config.interactive;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `display:block;width:100%;height:100%;touch-action:${interactive ? "none" : "pan-y"};pointer-events:${interactive ? "auto" : "none"}`;
    host.appendChild(canvas);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: transparent, antialias: true });
    } catch {
      canvas.remove();
      host.dataset.renderState = "unavailable";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.5));
    const scene = new THREE.Scene();
    if (!transparent) scene.background = new THREE.Color(config.background);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 8);
    const controls = interactive ? new OrbitControls(camera, canvas) : null;
    if (controls) {
      controls.enablePan = config.enablePan;
      controls.enableZoom = config.enableZoom;
      controls.minDistance = config.minDistance;
      controls.maxDistance = config.maxDistance;
      controls.enableDamping = !reduced;
      controls.autoRotate = config.autoRotate && !reduced;
      controls.autoRotateSpeed = 0.6;
    }

    const points = Math.max(8, Math.min(config.pointsPerLine, coarse ? 64 : 96));
    const segments = config.numLines * points;
    const positions = new Float32Array(segments * 6);
    const colors = new Float32Array(segments * 6);
    const vertices = new Float32Array((points + 1) * 3);
    const vertexColors = new Float32Array((points + 1) * 3);
    const geometry = new LineSegmentsGeometry();
    // setPositions/setColors allocate attributes: call once, then update their arrays in place.
    geometry.setPositions(positions);
    geometry.setColors(colors);
    const positionData = (geometry.getAttribute("instanceStart") as THREE.InterleavedBufferAttribute).data;
    const colorData = (geometry.getAttribute("instanceColorStart") as THREE.InterleavedBufferAttribute).data;
    positionData.setUsage(THREE.DynamicDrawUsage);
    colorData.setUsage(THREE.DynamicDrawUsage);
    const material = new LineMaterial({ linewidth: config.lineWidth, color: 0xffffff, transparent: true, vertexColors: true });
    const lines = new LineSegments2(geometry, material);
    lines.frustumCulled = false;
    scene.add(lines);

    const srgb = (css: string) => new THREE.Color(css).getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
    const start = srgb(config.color);
    const end = srgb(config.colorEnd ?? config.color);
    const fade = srgb(config.fadeColor ?? (transparent ? "#ffffff" : config.background));
    const cameraDirection = new THREE.Vector3();
    const constants = Array.from({ length: config.numLines }, (_, i) => ({
      offset: (i / config.numLines) * config.speed,
      cos: Math.cos((i / config.numLines) * Math.PI),
      sin: Math.sin((i / config.numLines) * Math.PI),
    }));
    const angles = Array.from({ length: points }, (_, i) => (i / points) * Math.PI * 2);
    const updateGeometry = (time: number) => {
      cameraDirection.copy(camera.position).normalize();
      for (let line = 0; line < config.numLines; line++) {
        const c = constants[line]!;
        const latitude = (((time + c.offset) % config.speed) / config.speed) * Math.PI;
        const radius = Math.sin(latitude) * config.radius;
        const yBase = Math.cos(latitude) * config.radius;
        for (let i = 0; i < points; i++) {
          const angle = angles[i]!;
          const wave = Math.sin(angle * config.squiggleFrequency + time * config.squiggleSpeed + line * 0.5) * config.squiggleAmount;
          const radialWave = Math.cos(angle * config.squiggleFrequency * 1.3 + time * config.squiggleSpeed * 0.8) * config.squiggleAmount * 0.5;
          const r = radius * (1 + wave + radialWave);
          const x = Math.cos(angle) * r;
          const y = yBase + Math.sin(angle * config.squiggleFrequency * 0.7 + time * config.squiggleSpeed * 1.2) * config.squiggleAmount * 0.4 * radius;
          const z = Math.sin(angle) * r;
          const worldX = x * c.cos + z * c.sin;
          const worldZ = -x * c.sin + z * c.cos;
          const offset = i * 3;
          vertices[offset] = worldX;
          vertices[offset + 1] = y;
          vertices[offset + 2] = worldZ;
          const t = THREE.MathUtils.clamp((y / config.radius + 1) / 2, 0, 1);
          const depth = ((worldX * cameraDirection.x + y * cameraDirection.y + worldZ * cameraDirection.z) / config.radius + 1) / 2;
          const k = depth * config.fadeStrength + (1 - config.fadeStrength);
          vertexColors[offset] = toLinear(fade.r + (start.r + (end.r - start.r) * t - fade.r) * k);
          vertexColors[offset + 1] = toLinear(fade.g + (start.g + (end.g - start.g) * t - fade.g) * k);
          vertexColors[offset + 2] = toLinear(fade.b + (start.b + (end.b - start.b) * t - fade.b) * k);
        }
        for (let channel = 0; channel < 3; channel++) {
          vertices[points * 3 + channel] = vertices[channel]!;
          vertexColors[points * 3 + channel] = vertexColors[channel]!;
        }
        for (let i = 0; i < points; i++) {
          const offset = (line * points + i) * 6;
          for (let channel = 0; channel < 3; channel++) {
            positions[offset + channel] = vertices[i * 3 + channel]!;
            positions[offset + 3 + channel] = vertices[(i + 1) * 3 + channel]!;
            colors[offset + channel] = vertexColors[i * 3 + channel]!;
            colors[offset + 3 + channel] = vertexColors[(i + 1) * 3 + channel]!;
          }
        }
      }
      positionData.needsUpdate = true;
      colorData.needsUpdate = true;
    };

    const timer = new THREE.Timer();
    timer.connect(document);
    let raf = 0;
    let lastFrame = 0;
    let visible = false;
    let disposed = false;
    const schedule = () => {
      if (!disposed && !raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden || disposed) return;
      if (!reduced && now - lastFrame < 1000 / 30 - 0.5) {
        schedule();
        return;
      }
      timer.update(now);
      controls?.update(Math.min(timer.getDelta(), 0.1));
      updateGeometry(reduced ? 0 : timer.getElapsed());
      renderer.render(scene, camera);
      lastFrame = now;
      if (!reduced) schedule();
    };
    const syncVisibility = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      lastFrame = 0;
      timer.reset();
      if (controls) controls.enabled = visible && !document.hidden;
      host.dataset.renderState = visible && !document.hidden ? (reduced ? "still" : "running") : "paused";
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      syncVisibility();
    });
    const resize = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      material.resolution.set(width, height);
      schedule();
    });
    observer.observe(host);
    resize.observe(host);
    document.addEventListener("visibilitychange", syncVisibility);
    if (reduced) controls?.addEventListener("change", schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      controls?.removeEventListener("change", schedule);
      controls?.dispose();
      timer.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [config, coarse, interactive, reduced, transparent]);

  return (
    <div ref={hostRef} className={`geo-orb ${className}`.trim()} style={transparent ? undefined : { background: config.background }} aria-hidden="true" />
  );
}

export default GeometricOrb;
