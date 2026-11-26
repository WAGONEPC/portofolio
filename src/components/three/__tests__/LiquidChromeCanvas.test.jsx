import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import LiquidChromeCanvas from '../LiquidChromeCanvas';

const threeMock = vi.hoisted(() => {
  const state = {
    throwWebGL: false,
    renderers: [],
    geometries: [],
    meshMaterials: [],
    pointsMaterials: [],
    textures: [],
    cameras: [],
    scenes: [],
    raycasters: [],
    meshes: [],
    pointsObjects: [],
    reset() {
      this.throwWebGL = false;
      this.renderers = [];
      this.geometries = [];
      this.meshMaterials = [];
      this.pointsMaterials = [];
      this.textures = [];
      this.cameras = [];
      this.scenes = [];
      this.raycasters = [];
      this.meshes = [];
      this.pointsObjects = [];
    },
  };

  const WebGLRenderer = vi.fn(function MockWebGLRenderer(options = {}) {
    if (state.throwWebGL) {
      throw new Error('WebGL context unavailable');
    }
    this.options = options;
    this.domElement = options.canvas ?? document.createElement('canvas');
    this.setSize = vi.fn();
    this.setPixelRatio = vi.fn();
    this.setClearColor = vi.fn();
    this.render = vi.fn();
    this.dispose = vi.fn();
    state.renderers.push(this);
  });

  const Scene = vi.fn(function MockScene() {
    this.fog = null;
    this.children = [];
    this.add = vi.fn((obj) => {
      this.children.push(obj);
    });
    state.scenes.push(this);
  });

  const FogExp2 = vi.fn(function MockFogExp2(color, density) {
    this.color = color;
    this.density = density;
  });

  const PerspectiveCamera = vi.fn(function MockPerspectiveCamera(fov, aspect, near, far) {
    this.fov = fov;
    this.aspect = aspect;
    this.near = near;
    this.far = far;
    this.position = {
      x: 0,
      y: 0,
      z: 0,
      set: vi.fn((x, y, z) => {
        this.position.x = x;
        this.position.y = y;
        this.position.z = z;
      }),
    };
    this.lookAt = vi.fn();
    this.updateProjectionMatrix = vi.fn();
    state.cameras.push(this);
  });

  const PlaneGeometry = vi.fn(function MockPlaneGeometry(
    width,
    depth,
    segmentsX = 1,
    segmentsY = 1,
  ) {
    this.args = [width, depth, segmentsX, segmentsY];
    const count = (segmentsX + 1) * (segmentsY + 1);
    const array = new Float32Array(count * 3);

    let ptr = 0;
    for (let iy = 0; iy <= segmentsY; iy++) {
      const z = (iy / segmentsY - 0.5) * depth;
      for (let ix = 0; ix <= segmentsX; ix++) {
        const x = (ix / segmentsX - 0.5) * width;
        array[ptr] = x;
        array[ptr + 1] = 0;
        array[ptr + 2] = z;
        ptr += 3;
      }
    }

    this.attributes = {
      position: {
        count,
        array,
        needsUpdate: false,
      },
    };
    this.rotateX = vi.fn();
    this.dispose = vi.fn();
    state.geometries.push(this);
  });

  const MeshBasicMaterial = vi.fn(function MockMeshBasicMaterial(options = {}) {
    this.options = options;
    this.dispose = vi.fn();
    state.meshMaterials.push(this);
  });

  const Mesh = vi.fn(function MockMesh(geometry, material) {
    this.geometry = geometry;
    this.material = material;
    this.position = { x: 0, y: 0, z: 0 };
    state.meshes.push(this);
  });

  const PointsMaterial = vi.fn(function MockPointsMaterial(options = {}) {
    this.options = options;
    this.dispose = vi.fn();
    state.pointsMaterials.push(this);
  });

  const Points = vi.fn(function MockPoints(geometry, material) {
    this.geometry = geometry;
    this.material = material;
    this.position = { x: 0, y: 0, z: 0 };
    state.pointsObjects.push(this);
  });

  const CanvasTexture = vi.fn(function MockCanvasTexture(canvas) {
    this.canvas = canvas;
    this.dispose = vi.fn();
    state.textures.push(this);
  });

  const Raycaster = vi.fn(function MockRaycaster() {
    this.ray = {
      intersectPlane: vi.fn((_plane, target) => {
        target.x = 12;
        target.y = 0;
        target.z = -8;
        return true;
      }),
    };
    this.setFromCamera = vi.fn();
    state.raycasters.push(this);
  });

  const Vector2 = vi.fn(function MockVector2(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  });

  const Vector3 = vi.fn(function MockVector3(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  });

  const Plane = vi.fn(function MockPlane(normal, constant) {
    this.normal = normal;
    this.constant = constant;
  });

  return {
    state,
    exports: {
      WebGLRenderer,
      Scene,
      FogExp2,
      PerspectiveCamera,
      PlaneGeometry,
      MeshBasicMaterial,
      Mesh,
      PointsMaterial,
      Points,
      CanvasTexture,
      Raycaster,
      Vector2,
      Vector3,
      Plane,
      AdditiveBlending: 2,
    },
  };
});

vi.mock('three', () => threeMock.exports);

describe('LiquidChromeCanvas', () => {
  let originalInnerWidth;
  let originalInnerHeight;
  let originalDevicePixelRatio;
  let originalMatchMedia;
  let originalIntersectionObserver;
  let originalRAF;
  let originalCancelRAF;
  let observerInstances;
  let rafQueue;
  let nextRafId;
  let rafSpy;
  let cancelRafSpy;
  let hiddenValue;

  const setViewport = ({ width, height = 844, dpr = 2 }) => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: width,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      writable: true,
      value: height,
    });
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      writable: true,
      value: dpr,
    });
  };

  const setReducedMotion = (matches) => {
    window.matchMedia = vi.fn((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? matches : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    }));
  };

  const flushNextFrame = () => {
    const entries = Array.from(rafQueue.entries());
    if (entries.length === 0) return;
    const [id, cb] = entries[0];
    rafQueue.delete(id);
    cb(performance.now());
  };

  beforeEach(() => {
    threeMock.state.reset();
    Object.values(threeMock.exports).forEach((val) => {
      if (typeof val?.mockClear === 'function') {
        val.mockClear();
      }
    });

    originalInnerWidth = window.innerWidth;
    originalInnerHeight = window.innerHeight;
    originalDevicePixelRatio = window.devicePixelRatio;
    originalMatchMedia = window.matchMedia;
    originalIntersectionObserver = globalThis.IntersectionObserver;
    originalRAF = globalThis.requestAnimationFrame;
    originalCancelRAF = globalThis.cancelAnimationFrame;

    setViewport({ width: 1440, height: 900, dpr: 2 });
    setReducedMotion(false);

    hiddenValue = false;
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      get: () => hiddenValue,
    });

    observerInstances = [];
    globalThis.IntersectionObserver = class MockIntersectionObserver {
      constructor(callback, options = {}) {
        this.callback = callback;
        this.options = options;
        this.observed = [];
        this.observe = vi.fn((el) => {
          this.observed.push(el);
        });
        this.unobserve = vi.fn();
        this.disconnect = vi.fn();
        observerInstances.push(this);
      }

      trigger(entries) {
        this.callback(entries, this);
      }
    };

    rafQueue = new Map();
    nextRafId = 1;
    rafSpy = vi.fn((cb) => {
      const id = nextRafId++;
      rafQueue.set(id, cb);
      return id;
    });
    cancelRafSpy = vi.fn((id) => {
      rafQueue.delete(id);
    });
    globalThis.requestAnimationFrame = rafSpy;
    globalThis.cancelAnimationFrame = cancelRafSpy;
    window.requestAnimationFrame = rafSpy;
    window.cancelAnimationFrame = cancelRafSpy;

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => ({
      createRadialGradient: vi.fn(() => ({
        addColorStop: vi.fn(),
      })),
      fillRect: vi.fn(),
    }));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();

    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      writable: true,
      value: originalInnerHeight,
    });
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      writable: true,
      value: originalDevicePixelRatio,
    });
    window.matchMedia = originalMatchMedia;
    globalThis.IntersectionObserver = originalIntersectionObserver;
    globalThis.requestAnimationFrame = originalRAF;
    globalThis.cancelAnimationFrame = originalCancelRAF;
    window.requestAnimationFrame = originalRAF;
    window.cancelAnimationFrame = originalCancelRAF;
    delete document.hidden;
  });

  it('uses mobile mesh density (56, 42) and clamps pixelRatio <= 1.5 when innerWidth === 390', () => {
    setViewport({ width: 390, height: 844, dpr: 3 });

    render(<LiquidChromeCanvas />);

    expect(threeMock.exports.PlaneGeometry).toHaveBeenCalledWith(280, 180, 56, 42);
    expect(threeMock.state.renderers).toHaveLength(1);
    const renderer = threeMock.state.renderers[0];
    expect(renderer.setPixelRatio).toHaveBeenCalledTimes(1);
    const pixelRatioArg = renderer.setPixelRatio.mock.calls[0][0];
    expect(pixelRatioArg).toBe(1.5);
    expect(pixelRatioArg).toBeLessThanOrEqual(1.5);
    expect(renderer.setClearColor).toHaveBeenCalledWith(0x050505, 1.0);
  });

  it('uses desktop mesh density (110, 85) and clamps pixelRatio <= 2 when innerWidth === 1440', () => {
    setViewport({ width: 1440, height: 900, dpr: 3 });

    render(<LiquidChromeCanvas />);

    expect(threeMock.exports.PlaneGeometry).toHaveBeenCalledWith(280, 180, 110, 85);
    expect(threeMock.state.renderers).toHaveLength(1);
    const renderer = threeMock.state.renderers[0];
    expect(renderer.setPixelRatio).toHaveBeenCalledTimes(1);
    expect(renderer.setPixelRatio.mock.invocationCallOrder[0]).toBeLessThan(
      renderer.setSize.mock.invocationCallOrder[0],
    );
    const pixelRatioArg = renderer.setPixelRatio.mock.calls[0][0];
    expect(pixelRatioArg).toBe(2);
    expect(pixelRatioArg).toBeLessThanOrEqual(2);

    setViewport({ width: 390, height: 844, dpr: 3 });
    window.dispatchEvent(new Event('resize'));
    expect(renderer.setPixelRatio).toHaveBeenCalledTimes(2);
    expect(renderer.setSize).toHaveBeenCalledTimes(2);
    expect(renderer.setPixelRatio.mock.invocationCallOrder[1]).toBeLessThan(
      renderer.setSize.mock.invocationCallOrder[1],
    );
  });

  it('renders a single static frame without scheduling requestAnimationFrame when prefers-reduced-motion is reduce', () => {
    setReducedMotion(true);

    render(<LiquidChromeCanvas />);

    const renderer = threeMock.state.renderers[0];
    const geometry = threeMock.state.geometries[0];
    const camera = threeMock.state.cameras[0];

    expect(renderer.render).toHaveBeenCalledTimes(1);
    expect(rafSpy).not.toHaveBeenCalled();
    expect(geometry.attributes.position.needsUpdate).toBe(true);
    expect(camera.lookAt).toHaveBeenCalledWith(0, -2, -6);

    const hasWaveElevation = Array.from(geometry.attributes.position.array).some(
      (val, idx) => idx % 3 === 1 && val !== 0,
    );
    expect(hasWaveElevation).toBe(true);
  });

  it('catches WebGLRenderer constructor errors gracefully and preserves #050505 backdrop', () => {
    threeMock.state.throwWebGL = true;

    expect(() => render(<LiquidChromeCanvas />)).not.toThrow();

    const container = screen.getByTestId('hero-canvas-container');
    expect(container).toBeInTheDocument();
    expect(container.style.backgroundColor).toBe('rgb(5, 5, 5)');
    expect(rafSpy).not.toHaveBeenCalled();
  });

  it('renders wireframe lines only without intersection dot points or 2D canvas textures', () => {
    render(<LiquidChromeCanvas />);

    expect(threeMock.exports.Points).not.toHaveBeenCalled();
    expect(threeMock.exports.PointsMaterial).not.toHaveBeenCalled();
    expect(threeMock.exports.CanvasTexture).not.toHaveBeenCalled();
    expect(threeMock.state.pointsObjects).toHaveLength(0);
    expect(threeMock.state.meshes).toHaveLength(2);
    expect(threeMock.state.meshMaterials[0].options.wireframe).toBe(true);
    expect(threeMock.state.renderers[0].render).toHaveBeenCalled();
  });

  it('modulates camera elevation and depth from scrollProgressRef across frames', () => {
    const scrollProgressRef = { current: 0 };

    render(<LiquidChromeCanvas scrollProgressRef={scrollProgressRef} />);

    const camera = threeMock.state.cameras[0];
    expect(camera.position.y).toBe(32);
    expect(camera.position.z).toBe(54);

    scrollProgressRef.current = 0.5;
    flushNextFrame();
    expect(camera.position.y).toBe(36);
    expect(camera.position.z).toBe(48);

    scrollProgressRef.current = 1.5;
    flushNextFrame();
    expect(camera.position.y).toBe(40);
    expect(camera.position.z).toBe(42);
    expect(camera.lookAt).toHaveBeenLastCalledWith(0, -2, -6);
  });

  it('pauses rAF when container leaves viewport or tab becomes hidden and resumes cleanly', () => {
    render(<LiquidChromeCanvas />);

    expect(observerInstances).toHaveLength(1);
    expect(observerInstances[0].options).toEqual({ threshold: 0 });
    expect(rafSpy).toHaveBeenCalledTimes(1);
    const firstRafId = rafSpy.mock.results[0].value;

    // Off-screen pauses animation
    observerInstances[0].trigger([{ isIntersecting: false }]);
    expect(cancelRafSpy).toHaveBeenCalledWith(firstRafId);
    expect(rafQueue.size).toBe(0);

    // Tab becomes visible while still off-screen: stays paused
    hiddenValue = false;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(rafQueue.size).toBe(0);

    // Back in viewport: resumes animation
    observerInstances[0].trigger([{ isIntersecting: true }]);
    expect(rafSpy).toHaveBeenCalledTimes(2);
    const secondRafId = rafSpy.mock.results[1].value;

    // Tab hidden: pauses animation
    hiddenValue = true;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(cancelRafSpy).toHaveBeenCalledWith(secondRafId);
    expect(rafQueue.size).toBe(0);

    // Tab visible again: resumes animation
    hiddenValue = false;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(rafSpy).toHaveBeenCalledTimes(3);
  });

  it('disposes Three.js resources, cancels rAF, removes listeners, and disconnects observer on unmount', () => {
    const heroEl = document.createElement('section');
    heroEl.getBoundingClientRect = vi.fn(() => ({
      left: 0,
      top: 0,
      width: 1200,
      height: 800,
    }));
    const heroRef = { current: heroEl };

    const removeWindowSpy = vi.spyOn(window, 'removeEventListener');
    const removeDocumentSpy = vi.spyOn(document, 'removeEventListener');

    const { unmount } = render(<LiquidChromeCanvas heroRef={heroRef} />);

    window.dispatchEvent(new MouseEvent('mousemove', { clientX: 600, clientY: 400 }));
    expect(heroEl.getBoundingClientRect).toHaveBeenCalled();
    expect(threeMock.state.raycasters[0].setFromCamera).toHaveBeenCalled();

    const renderer = threeMock.state.renderers[0];
    const geometry = threeMock.state.geometries[0];
    const [wireframeMaterial, darkMaterial] = threeMock.state.meshMaterials;
    const observer = observerInstances[0];
    const activeRafId = rafSpy.mock.results[0].value;

    unmount();

    expect(cancelRafSpy).toHaveBeenCalledWith(activeRafId);
    expect(observer.disconnect).toHaveBeenCalledTimes(1);

    expect(removeWindowSpy).toHaveBeenCalledWith('mousemove', expect.any(Function));
    expect(removeWindowSpy).toHaveBeenCalledWith('touchmove', expect.any(Function));
    expect(removeWindowSpy).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(removeDocumentSpy).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function),
    );

    expect(geometry.dispose).toHaveBeenCalledTimes(1);
    expect(wireframeMaterial.dispose).toHaveBeenCalledTimes(1);
    expect(darkMaterial.dispose).toHaveBeenCalledTimes(1);
    expect(renderer.dispose).toHaveBeenCalledTimes(1);
  });
});
