import {
  Color,
  DirectionalLight,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Points,
  Scene,
  WebGLRenderer,
} from "three";

/** Soft light panels for the metal to reflect. */
function studioLight(renderer: WebGLRenderer) {
  const studio = new Scene();
  studio.background = new Color(0x5d5670);
  const panels = [
    { size: [5, 5], at: [-5, 5, 5], power: 4, color: 0xffffff },
    { size: [1.2, 8], at: [7, 1, 4], power: 3, color: 0xffe2c4 },
    { size: [9, 2], at: [0, -6, 3], power: 0.8, color: 0xb9a9d6 },
    { size: [3, 3], at: [2, 6, -4], power: 3, color: 0xffffff },
  ];
  for (const { size, at, power, color } of panels) {
    const panel = new Mesh(
      new PlaneGeometry(size[0], size[1]),
      new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }),
    );
    panel.position.set(at[0], at[1], at[2]);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  }
  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(studio, 0.05);
  generator.dispose();
  disposeObjects(studio);
  return target;
}

function disposeObjects(scene: Scene) {
  scene.traverse((object) => {
    if (!(object instanceof Mesh || object instanceof Points)) return;
    object.geometry.dispose();
    for (const material of [object.material].flat()) {
      material.map?.dispose();
      material.emissiveMap?.dispose();
      material.dispose();
    }
  });
}

/** A lit scene on a transparent canvas, drawn only while `watched` is on screen.
 * Throws without WebGL. */
export function createStage({ canvas, watched, fov, onLost }: {
  canvas: HTMLCanvasElement;
  watched: HTMLElement;
  fov: number;
  onLost: () => void;
}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const environment = studioLight(renderer);
  scene.environment = environment.texture;
  const keyLight = new DirectionalLight(0xffffff, 1);
  keyLight.position.set(-3, 4, 5);
  scene.add(keyLight);
  const camera = new PerspectiveCamera(fov, 1, 0.1, 60);

  let stop = () => {};
  /** Calls `draw` before each frame, with the seconds since the last one and the clock. */
  function run(draw: (elapsed: number, time: number) => void) {
    let frame = 0;
    let last = performance.now();
    const render = (elapsed: number) => {
      draw(elapsed, last / 1000);
      renderer.render(scene, camera);
    };
    const tick = (now: number) => {
      const elapsed = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      render(elapsed);
      frame = requestAnimationFrame(tick);
    };
    const resizing = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      render(0);
    });
    resizing.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visibility.observe(watched);
    canvas.addEventListener("webglcontextlost", onLost);
    stop = () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }

  function dispose() {
    stop();
    disposeObjects(scene);
    environment.dispose();
    renderer.dispose();
  }

  return { renderer, scene, camera, run, dispose };
}
