import { CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry } from "three";
import { createStage } from "./stage";
import { createVisor, loadVisorTextures } from "./visor";

/* The visor of the hero. It starts closed, in the pose of the illustration it takes over from,
   opens and closes once, and then follows the pointer. Without one, it sways on its own. */

const START = { turn: -0.26, tilt: 0.03 };
const OPENING_SECONDS = 2.4;

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

function floorShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(40,28,62,.42)");
  gradient.addColorStop(0.5, "rgba(40,28,62,.16)");
  gradient.addColorStop(1, "rgba(40,28,62,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const shadow = new Mesh(
    new PlaneGeometry(2, 0.26),
    new MeshBasicMaterial({ map: new CanvasTexture(canvas), transparent: true, depthWrite: false }),
  );
  shadow.position.set(0, -1.58, -0.3);
  return shadow;
}

/** Resolves once the first frame is drawn, with the function that stops the scene. */
export async function startHeroScene({ canvas, onLost }: {
  canvas: HTMLCanvasElement;
  onLost: () => void;
}) {
  const textures = await loadVisorTextures();
  const stage = createStage({ canvas, watched: canvas, fov: 26, onLost });
  const visor = createVisor(textures);
  const shadow = floorShadow();
  stage.scene.add(visor.group, shadow);
  stage.camera.position.set(0, 0, 7.1);

  let { turn, tilt } = START;
  let target = { ...START };
  let lastMove = -Infinity;
  let age = 0;

  const follow = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const { left, top, width, height } = canvas.getBoundingClientRect();
    target = {
      turn: clamp((event.clientX - left - width / 2) / window.innerWidth) * 0.85,
      tilt: clamp((event.clientY - top - height / 2) / window.innerHeight) * 0.45,
    };
    lastMove = performance.now() / 1000;
  };
  window.addEventListener("pointermove", follow);

  stage.run((elapsed, time) => {
    age += elapsed;
    if (time - lastMove > 3) {
      const sway = age - 1;
      target =
        sway < 0
          ? { ...START }
          : { turn: START.turn * Math.cos(sway * 0.5), tilt: START.tilt * Math.cos(sway * 0.4) };
    }
    const catchUp = 1 - Math.exp(-elapsed * 5);
    turn += (target.turn - turn) * catchUp;
    tilt += (target.tilt - tilt) * catchUp;

    const opening = Math.min(1, Math.max(0, age - 0.3) / OPENING_SECONDS);
    const float = Math.sin(age * 1.1) * 0.035;
    visor.assemble(1 - 0.62 * Math.sin(opening * Math.PI) ** 2);
    visor.group.rotation.set(tilt, turn, 0);
    visor.group.position.y = 0.06 + float;
    shadow.material.opacity = 1 - float * 4;
  });

  return () => {
    window.removeEventListener("pointermove", follow);
    stage.dispose();
  };
}
