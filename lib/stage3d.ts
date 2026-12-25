import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { models, type Model } from "./models3d";

function dispose(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat()) { m.map?.dispose(); m.dispose(); }
  });
}

/** Draws one model at a time on a round stage. Loaded only once the page itself has. */
export function createStage(canvas: HTMLCanvasElement, first: string) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(3.5, 6, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3.5, bottom: -2.5, far: 14 });
  const rim = new THREE.DirectionalLight("#a9e2c6", 1.8);
  rim.position.set(-4, 3, -4);
  scene.add(sun, rim);

  const floor = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.72, 0.14, 128), new THREE.MeshPhysicalMaterial({ color: "#0c4a35", roughness: 0.5, clearcoat: 0.35 }));
  plate.position.y = -0.07;
  plate.receiveShadow = true;
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.695, 0.018, 12, 160), new THREE.MeshBasicMaterial({ color: "#7fe0b4", toneMapped: false }));
  halo.rotation.x = Math.PI / 2;
  halo.position.y = -0.015;
  floor.add(plate, halo);
  scene.add(floor);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, enablePan: false, enableZoom: false, minPolarAngle: 0.75, maxPolarAngle: 1.5, autoRotateSpeed: 1.6 });
  controls.target.set(0, 1.0, 0);
  // Sideways drags turn the model; up and down still scrolls the page on a phone.
  canvas.style.touchAction = "pan-y";

  let opening = first, model: Model | undefined, time = 2, last = 0, grown = 1, visible = false;
  const show = (slug: string) => {
    if (model) { scene.remove(model.object); dispose(model.object); }
    model = models[slug]();
    scene.add(model.object);
    grown = slug === opening || matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0; // the first one takes over from its picture
    opening = "";
    camera.position.copy(controls.target).add(new THREE.Vector3(0.62, 0.3, 1).normalize().multiplyScalar(distance()));
  };
  /** Far enough back for the stage to fit, whatever the shape of the space. Same framing as a square picture with object-fit: contain. */
  const distance = () => 7.6 / Math.min(1, Math.max(camera.aspect, 0.1));
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camera.position.sub(controls.target).setLength(distance()).add(controls.target);
  };
  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (controls.autoRotate) time += dt;
    grown = Math.min(1, grown + dt * 1.8);
    const ease = 1 - (1 - grown) ** 3;
    if (model) { model.object.position.y = (1 - ease) * 0.5; model.object.rotation.y = (1 - ease) * -1.2; if (controls.autoRotate) model.tick?.(time); }
    controls.update(dt);
    renderer.render(scene, camera);
  };
  const run = () => renderer.setAnimationLoop(visible ? frame : null);

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  seen.observe(canvas);
  resize();
  show(first);

  return {
    show,
    turning: (on: boolean) => { controls.autoRotate = on; },
    destroy: () => {
      renderer.setAnimationLoop(null);
      sizes.disconnect(); seen.disconnect(); controls.dispose();
      dispose(scene); room.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
export type Stage = ReturnType<typeof createStage>;
