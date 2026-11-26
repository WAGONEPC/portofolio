import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  CanvasTexture,
  FogExp2,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';

const PLANE_WIDTH = 280;
const PLANE_DEPTH = 180;
const MOBILE_BREAKPOINT = 768;
const BACKDROP_COLOR = 0x050505;
const WIREFRAME_COLOR = 0xd8dde3;
const PARTICLE_COLOR = 0xffffff;
const CAMERA_BASE_Y = 32;
const CAMERA_BASE_Z = 54;
const CAMERA_LOOK_AT = [0, -2, -6];

function getViewportProfile(viewportWidth) {
  const isMobile = viewportWidth < MOBILE_BREAKPOINT;
  return {
    segmentsX: isMobile ? 56 : 110,
    segmentsY: isMobile ? 42 : 85,
    pixelRatio: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2),
  };
}

function createDotTexture() {
  const size = 64;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext?.('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.3, 'rgba(235, 245, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(180, 200, 225, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  return new CanvasTexture(cvs);
}

function updateWaveGeometry({
  basePositions,
  positions,
  vertexCount,
  elapsedTime,
  rippleCenter,
  rippleStrength,
}) {
  const t = elapsedTime * 0.42;

  for (let i = 0; i < vertexCount; i++) {
    const i3 = i * 3;
    const x = basePositions[i3];
    const z = basePositions[i3 + 2];

    const wave1 = Math.sin(x * 0.035 + t * 0.85 + z * 0.018) * 4.4;
    const wave2 = Math.cos(z * 0.04 - t * 0.6 + x * 0.025) * 3.5;
    const wave3 = Math.sin((x + z) * 0.02 + t * 0.4) * 2.3;

    let totalHeight = wave1 + wave2 + wave3;

    if (rippleStrength > 0.01) {
      const dx = x - rippleCenter.x;
      const dz = z - rippleCenter.y;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist < 58.0) {
        const falloff = Math.exp(-dist * 0.06);
        const rippleWave =
          Math.sin(dist * 0.28 - elapsedTime * 3.2) *
          (rippleStrength * 1.5) *
          falloff;
        totalHeight += rippleWave;
      }
    }

    positions[i3 + 1] = totalHeight;
  }
}

/**
 * Adaptive, viewport-gated Three.js Liquid Chrome Wave hero backdrop.
 * Preserves the three-layer monochrome chrome terrain and raycasted ripples
 * while scaling mesh density for mobile, tracking scroll depth, and honoring
 * reduced-motion and WebGL fallback constraints.
 */
export default function LiquidChromeCanvas({ heroRef, scrollProgressRef }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const latestHeroRef = useRef(heroRef);
  const latestScrollProgressRef = useRef(scrollProgressRef);

  latestHeroRef.current = heroRef;
  latestScrollProgressRef.current = scrollProgressRef;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') {
      return undefined;
    }

    let renderer = null;
    let geometry = null;
    let wireframeMaterial = null;
    let pointsMaterial = null;
    let dotTexture = null;
    let darkMaterial = null;
    let observer = null;
    let animationFrameId = null;
    let isUnmounted = false;
    let resizeAttached = false;
    let motionListenersAttached = false;

    const handlePointerMoveRef = { current: null };
    const handleTouchMoveRef = { current: null };
    const handleResizeRef = { current: null };
    const handleVisibilityChangeRef = { current: null };

    const cleanup = () => {
      isUnmounted = true;

      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }

      observer?.disconnect();
      observer = null;

      if (resizeAttached && handleResizeRef.current) {
        window.removeEventListener('resize', handleResizeRef.current);
        resizeAttached = false;
      }

      if (motionListenersAttached) {
        if (handlePointerMoveRef.current) {
          window.removeEventListener('mousemove', handlePointerMoveRef.current);
        }
        if (handleTouchMoveRef.current) {
          window.removeEventListener('touchmove', handleTouchMoveRef.current);
        }
        if (handleVisibilityChangeRef.current) {
          document.removeEventListener(
            'visibilitychange',
            handleVisibilityChangeRef.current,
          );
        }
        motionListenersAttached = false;
      }

      geometry?.dispose();
      geometry = null;
      wireframeMaterial?.dispose();
      wireframeMaterial = null;
      pointsMaterial?.dispose();
      pointsMaterial = null;
      dotTexture?.dispose();
      dotTexture = null;
      darkMaterial?.dispose();
      darkMaterial = null;
      renderer?.dispose();
      renderer = null;
    };

    try {
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const getContainerSize = () => ({
        width: container.clientWidth || window.innerWidth || 1,
        height: container.clientHeight || window.innerHeight || 1,
      });

      const { width, height } = getContainerSize();
      const { segmentsX, segmentsY, pixelRatio } = getViewportProfile(
        window.innerWidth,
      );

      renderer = new WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height);
      renderer.setClearColor(BACKDROP_COLOR, 1.0);

      const scene = new Scene();
      scene.fog = new FogExp2(BACKDROP_COLOR, 0.012);

      const camera = new PerspectiveCamera(48, width / height, 0.1, 1000);
      camera.position.set(0, CAMERA_BASE_Y, CAMERA_BASE_Z);
      camera.lookAt(...CAMERA_LOOK_AT);

      geometry = new PlaneGeometry(
        PLANE_WIDTH,
        PLANE_DEPTH,
        segmentsX,
        segmentsY,
      );
      geometry.rotateX(-Math.PI / 2);

      const posAttr = geometry.attributes.position;
      const vertexCount = posAttr.count;
      const basePositions = new Float32Array(posAttr.array);

      wireframeMaterial = new MeshBasicMaterial({
        color: WIREFRAME_COLOR,
        wireframe: true,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      });
      scene.add(new Mesh(geometry, wireframeMaterial));

      dotTexture = createDotTexture();
      pointsMaterial = new PointsMaterial({
        color: PARTICLE_COLOR,
        size: 1.6,
        map: dotTexture,
        transparent: true,
        opacity: 0.88,
        blending: AdditiveBlending,
        depthWrite: false,
      });
      scene.add(new Points(geometry, pointsMaterial));

      darkMaterial = new MeshBasicMaterial({
        color: BACKDROP_COLOR,
        transparent: true,
        opacity: 0.82,
        depthWrite: true,
      });
      const darkMesh = new Mesh(geometry, darkMaterial);
      darkMesh.position.y = -0.15;
      scene.add(darkMesh);

      const raycaster = new Raycaster();
      const mouseNorm = new Vector2(-10, -10);
      const targetRippleCenter = new Vector2(0, 0);
      const currentRippleCenter = new Vector2(0, 0);
      let rippleStrength = 0.0;
      let targetStrength = 0.0;
      let mouseHovering = false;

      const mathPlane = new Plane(new Vector3(0, 1, 0), 0);
      const intersectionPoint = new Vector3();

      const renderFrame = (elapsedTime) => {
        if (isUnmounted || !renderer || !geometry) return;

        currentRippleCenter.x +=
          (targetRippleCenter.x - currentRippleCenter.x) * 0.07;
        currentRippleCenter.y +=
          (targetRippleCenter.y - currentRippleCenter.y) * 0.07;
        rippleStrength += (targetStrength - rippleStrength) * 0.05;
        if (!mouseHovering) {
          targetStrength *= 0.94;
        }

        updateWaveGeometry({
          basePositions,
          positions: geometry.attributes.position.array,
          vertexCount,
          elapsedTime,
          rippleCenter: currentRippleCenter,
          rippleStrength,
        });
        geometry.attributes.position.needsUpdate = true;

        const rawProgress = Number(latestScrollProgressRef.current?.current ?? 0);
        const scrollProgress = Number.isFinite(rawProgress)
          ? Math.max(0, Math.min(1, rawProgress))
          : 0;

        const t = elapsedTime * 0.42;
        camera.position.x = Math.sin(t * 0.25) * 4.0;
        camera.position.y = CAMERA_BASE_Y + scrollProgress * 8;
        camera.position.z = CAMERA_BASE_Z - scrollProgress * 12;
        camera.lookAt(...CAMERA_LOOK_AT);

        renderer.render(scene, camera);
      };

      const handleResize = () => {
        if (isUnmounted || !renderer) return;
        const { width: nextWidth, height: nextHeight } = getContainerSize();
        const { pixelRatio: nextRatio } = getViewportProfile(window.innerWidth);
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(nextRatio);
        renderer.setSize(nextWidth, nextHeight);

        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      };

      handleResizeRef.current = handleResize;
      window.addEventListener('resize', handleResize);
      resizeAttached = true;

      renderFrame(0);

      if (prefersReducedMotion) {
        return cleanup;
      }

      const handlePointerMove = (e) => {
        const targetEl = latestHeroRef.current?.current || container;
        const rect = targetEl.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0) {
          mouseHovering = false;
          targetStrength = 0.0;
          return;
        }

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          mouseHovering = true;
          mouseNorm.x = (x / rect.width) * 2 - 1;
          mouseNorm.y = -(y / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouseNorm, camera);
          if (raycaster.ray.intersectPlane(mathPlane, intersectionPoint)) {
            targetRippleCenter.x = intersectionPoint.x;
            targetRippleCenter.y = intersectionPoint.z;
            targetStrength = 3.6;
          }
        } else {
          mouseHovering = false;
          targetStrength = 0.0;
        }
      };

      const handleTouchMove = (e) => {
        if (e.touches && e.touches.length > 0) {
          handlePointerMove(e.touches[0]);
        }
      };

      let isInViewport = true;
      let isTabVisible =
        typeof document !== 'undefined' ? !document.hidden : true;
      let startTime = performance.now();
      let pausedAt = isTabVisible ? null : startTime;

      const shouldAnimate = () =>
        !isUnmounted && !prefersReducedMotion && isInViewport && isTabVisible;

      const stopLoop = () => {
        if (animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        if (pausedAt === null) {
          pausedAt = performance.now();
        }
      };

      const tick = () => {
        if (!shouldAnimate()) {
          animationFrameId = null;
          return;
        }

        const elapsedTime = (performance.now() - startTime) / 1000;
        renderFrame(elapsedTime);

        if (shouldAnimate()) {
          animationFrameId = requestAnimationFrame(tick);
        } else {
          animationFrameId = null;
        }
      };

      const startLoop = () => {
        if (!shouldAnimate() || animationFrameId !== null) return;
        if (pausedAt !== null) {
          startTime += performance.now() - pausedAt;
          pausedAt = null;
        }
        animationFrameId = requestAnimationFrame(tick);
      };

      const handleVisibilityChange = () => {
        isTabVisible = !document.hidden;
        if (shouldAnimate()) {
          startLoop();
        } else {
          stopLoop();
        }
      };

      handlePointerMoveRef.current = handlePointerMove;
      handleTouchMoveRef.current = handleTouchMove;
      handleVisibilityChangeRef.current = handleVisibilityChange;

      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);
      motionListenersAttached = true;

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              isInViewport = entry.isIntersecting;
            }
            if (shouldAnimate()) {
              startLoop();
            } else {
              stopLoop();
            }
          },
          { threshold: 0 },
        );
        observer.observe(container);
      }

      startLoop();
    } catch {
      cleanup();
      return undefined;
    }

    return cleanup;
  }, []);

  return (
    <div
      ref={containerRef}
      id="hero-canvas-container"
      data-testid="hero-canvas-container"
      className="absolute inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden bg-[#050505]"
      style={{ backgroundColor: '#050505' }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        id="liquid-chrome-canvas"
        className="w-full h-full block"
      />
    </div>
  );
}
