import {
  BufferAttribute,
  BufferGeometry,
  IcosahedronGeometry,
  Mesh,
  MeshPhysicalMaterial,
  Points,
  ShaderMaterial,
  Vector3,
} from "three";
import { createStage } from "./stage";
import { createVisor, loadVisorTextures } from "./visor";

/* "How it works" as one scene driven by the scroll: 50,000 points (the network) fall away until
   three are left (the short list), and one of them ends up inside the visor (the hire). */

const NETWORK_SIZE = 50_000;
const VIOLET = 0x8a68c4;
const TEAL = 0x3fb8cd;

/** Where each candidate sits inside the network and then in the short list. The middle one is hired. */
const CANDIDATES = [
  { inNetwork: new Vector3(-1.5, 0.1, 0.8), inList: new Vector3(-1.35, 0, 0), color: VIOLET },
  { inNetwork: new Vector3(0.5, 0.05, 1.5), inList: new Vector3(0, 0, 0), color: TEAL, hired: true },
  { inNetwork: new Vector3(1.4, 0.1, -0.9), inList: new Vector3(1.35, 0, 0), color: VIOLET },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

function createNetwork() {
  const count = NETWORK_SIZE - CANDIDATES.length;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    let radius = 0.25 + Math.sqrt(Math.random()) * 2.35;
    // Almost half of the points gather in rings, like the ones on a radar.
    if (Math.random() < 0.45) {
      radius = Math.round(radius / 0.52) * 0.52 + (Math.random() - 0.5) * 0.07;
    }
    const height = (Math.random() + Math.random() + Math.random() - 1.5) * 0.42;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = height * (1.15 - radius / 3);
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    seeds[i] = Math.random();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("seed", new BufferAttribute(seeds, 1));

  const uniforms = { leaving: { value: 0 }, sweep: { value: 0 }, pointScale: { value: 1 } };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute float seed;
      uniform float leaving, sweep, pointScale;
      varying float vHit, vAlpha;
      void main() {
        float gone = smoothstep(seed * .55, seed * .55 + .45, leaving);
        vec3 p = position;
        p.xz *= 1. + gone * (.35 + seed * .9);
        p.y -= gone * gone * (1.2 + seed * 2.2);
        float behind = mod(sweep - atan(position.z, position.x), 6.28318);
        vHit = exp(-behind * 2.4) * (1. - gone);
        vAlpha = (1. - gone) * (.3 + seed * .5);
        vec4 viewPosition = modelViewMatrix * vec4(p, 1.);
        gl_PointSize = pointScale * (1.5 + seed * 1.4 + vHit * 1.6) * (7. / -viewPosition.z);
        gl_Position = projectionMatrix * viewPosition;
      }`,
    fragmentShader: `
      varying float vHit, vAlpha;
      void main() {
        float d = length(gl_PointCoord - .5);
        if (d > .5) discard;
        vec3 color = mix(vec3(.30, .18, .50), vec3(.05, .50, .60), clamp(vHit * 1.3, 0., 1.));
        gl_FragColor = vec4(color, (vAlpha + vHit * .6) * (1. - smoothstep(.3, .5, d)));
      }`,
  });
  return { points: new Points(geometry, material), uniforms };
}

/** Draws the scene in `canvas`. `track` is the tall element whose scroll drives it, and `onStep`
 * gets the step (0 to 2) that the scene is showing. */
export async function startHowScene({ canvas, track, onStep, onLost }: {
  canvas: HTMLCanvasElement;
  track: HTMLElement;
  onStep: (step: number) => void;
  onLost: () => void;
}) {
  const textures = await loadVisorTextures();
  const stage = createStage({ canvas, watched: track, fov: 32, onLost });
  const { camera } = stage;

  const network = createNetwork();
  const visor = createVisor(textures);
  const gem = new IcosahedronGeometry(1, 0);
  const gems = CANDIDATES.map(
    ({ color }) =>
      new Mesh(
        gem,
        new MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.25, clearcoat: 0.6, flatShading: true }),
      ),
  );
  stage.scene.add(network.points, visor.group, ...gems);

  /** 0 = network, 1 = short list, 2 = hire. Each step holds still for a while. */
  const scrolledPhase = () => {
    const { top, height } = track.getBoundingClientRect();
    const progress = clamp(-top / (height - window.innerHeight));
    return smoothstep(0.18, 0.42, progress) + smoothstep(0.6, 0.86, progress);
  };

  function draw(phase: number, time: number) {
    const listing = clamp(phase);
    const hiring = clamp(phase - 1);

    // Step back on narrow canvases so that the network fits.
    const distance = (9.4 - listing) / clamp(camera.aspect, 0.6, 1.3) + 0.4 * hiring;
    camera.position.set(0, 2.5 - 2.4 * listing, distance);
    camera.lookAt(0, 0, 0);

    network.points.visible = listing < 1;
    network.points.rotation.y = time * 0.04;
    network.uniforms.leaving.value = listing;
    network.uniforms.sweep.value = time * 1.1;
    // Finer points on small canvases, so that the network does not turn into a blot.
    network.uniforms.pointScale.value =
      stage.renderer.getPixelRatio() * clamp(canvas.clientHeight / 600, 0.5, 1);

    CANDIDATES.forEach(({ inNetwork, inList, hired }, i) => {
      const size = 0.07 + 0.35 * listing;
      gems[i].position.lerpVectors(inNetwork, inList, listing);
      gems[i].position.y -= hiring * (hired ? 0.1 : 1.2);
      gems[i].rotation.set(time * 0.4 + i, time * 0.5 + i, 0);
      gems[i].scale.setScalar(
        Math.max(0.0001, hired ? size - 0.12 * hiring : size * (1 - smoothstep(0, 0.5, hiring))),
      );
    });

    visor.group.visible = hiring > 0.01;
    visor.group.rotation.y = Math.sin(time * 0.5) * 0.22 * hiring;
    visor.assemble(hiring);
  }

  let phase = scrolledPhase();
  let step = -1;
  stage.run((elapsed, time) => {
    phase += (scrolledPhase() - phase) * (1 - Math.exp(-elapsed * 7));
    if (Math.round(phase) !== step) {
      step = Math.round(phase);
      onStep(step);
    }
    draw(phase, time);
  });

  return stage.dispose;
}
