import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Hand-built 3D equipment for the homepage showroom. These are illustrations of
 * the type of equipment, like the photos, not models of a particular product.
 * Each stands on y = 0 and faces +z. `tick` animates it, when it moves.
 */
export type Model = { object: THREE.Group; tick?: (seconds: number) => void };
type V = [number, number, number];

function kit() {
  const plastic = (color: string, roughness = 0.38) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.45, clearcoatRoughness: 0.35 });
  const mat = {
    white: plastic("#eef1ed"), grey: plastic("#b9c2bc", 0.5), black: plastic("#17201c", 0.45), jade: plastic("#0f7a54"),
    rubber: new THREE.MeshStandardMaterial({ color: "#1b211e", roughness: 0.9 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#dfe5e1", metalness: 1, roughness: 0.16 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#0c2a1f", metalness: 0.2, roughness: 0.05, clearcoat: 1 }),
    sheet: new THREE.MeshStandardMaterial({ color: "#f7f8f5", roughness: 0.95 }),
    mattress: new THREE.MeshStandardMaterial({ color: "#2f8a67", roughness: 0.8 }),
  };
  const add = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, at: V, turn: V = [0, 0, 0]) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(...at);
    m.rotation.set(...turn);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  return {
    mat, add,
    box: (p: THREE.Object3D, m: THREE.Material, size: V, at: V, r = 0.06, turn?: V) => add(p, new RoundedBoxGeometry(...size, 5, Math.min(r, ...size.map((s) => s / 2.01))), m, at, turn),
    /** A cylinder along y, or a cone when the two radii differ. */
    rod: (p: THREE.Object3D, m: THREE.Material, r: number, h: number, at: V, turn?: V, top = r) => add(p, new THREE.CylinderGeometry(top, r, h, 48), m, at, turn),
    ring: (p: THREE.Object3D, m: THREE.Material, r: number, tube: number, at: V, turn?: V) => add(p, new THREE.TorusGeometry(r, tube, 16, 64), m, at, turn),
    /** A bent tube through the given points. */
    tube: (p: THREE.Object3D, m: THREE.Material, r: number, points: V[], bend = 0.12) => add(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((q) => new THREE.Vector3(...q)), false, "catmullrom", bend), 80, r, 14), m, [0, 0, 0]),
  };
}

const Z: V = [Math.PI / 2, 0, 0], X: V = [0, 0, Math.PI / 2];

function microscope(): Model {
  const g = new THREE.Group(), { mat, box, rod, ring, tube } = kit();
  // Base with its stage plate, clips and lamp dials
  box(g, mat.white, [1.7, 0.34, 1.75], [0, 0.2, 0], 0.13);
  for (const x of [-0.65, 0.65]) for (const z of [-0.68, 0.68]) rod(g, mat.rubber, 0.09, 0.06, [x, 0.03, z]);
  rod(g, mat.chrome, 0.47, 0.03, [0, 0.385, 0.2]);
  rod(g, mat.glass, 0.43, 0.03, [0, 0.395, 0.2]);
  for (const s of [-1, 1]) {
    rod(g, mat.chrome, 0.035, 0.1, [s * 0.5, 0.42, -0.2]);
    box(g, mat.chrome, [0.05, 0.015, 0.5], [s * 0.38, 0.45, 0.02], 0.007, [0, -s * 0.5, 0]);
    rod(g, mat.black, 0.1, 0.09, [s * 0.32, 0.2, 0.9], Z);
    box(g, mat.white, [0.015, 0.1, 0.01], [s * 0.32, 0.22, 0.95], 0.004);
  }
  // Column, focus block and knobs
  rod(g, mat.black, 0.17, 0.16, [0, 0.43, -0.58]);
  rod(g, mat.chrome, 0.085, 2.35, [0, 1.55, -0.58]);
  rod(g, mat.black, 0.1, 0.06, [0, 2.74, -0.58]);
  box(g, mat.white, [0.46, 0.78, 0.42], [0, 1.62, -0.52], 0.08);
  for (const s of [-1, 1]) {
    rod(g, mat.chrome, 0.06, 0.2, [s * 0.3, 1.6, -0.5], X);
    rod(g, mat.black, 0.19, 0.16, [s * 0.42, 1.6, -0.5], X);
    ring(g, mat.rubber, 0.185, 0.022, [s * 0.48, 1.6, -0.5], [0, Math.PI / 2, 0]);
  }
  // Arm, holder ring, objective and zoom body
  box(g, mat.white, [0.3, 0.2, 0.62], [0, 1.78, -0.12], 0.07);
  rod(g, mat.white, 0.4, 0.2, [0, 1.78, 0.2]);
  ring(g, mat.grey, 0.4, 0.018, [0, 1.78, 0.2], Z);
  rod(g, mat.black, 0.24, 0.3, [0, 1.54, 0.2], undefined, 0.33);
  rod(g, mat.chrome, 0.245, 0.03, [0, 1.38, 0.2]);
  rod(g, mat.glass, 0.2, 0.02, [0, 1.365, 0.2]);
  rod(g, mat.white, 0.34, 0.5, [0, 2.1, 0.2], undefined, 0.31);
  for (const s of [-1, 1]) rod(g, mat.black, 0.11, 0.12, [s * 0.36, 2.12, 0.2], X);
  // Binocular head, tilted towards the user
  const head = new THREE.Group();
  head.position.set(0, 2.42, 0.2);
  head.rotation.x = 0.82;
  g.add(head);
  box(head, mat.white, [0.82, 0.5, 0.5], [0, 0.1, 0], 0.16);
  for (const s of [-1, 1]) {
    rod(head, mat.white, 0.17, 0.42, [s * 0.225, 0.46, 0], undefined, 0.155);
    rod(head, mat.chrome, 0.15, 0.03, [s * 0.225, 0.68, 0]);
    rod(head, mat.black, 0.135, 0.3, [s * 0.225, 0.84, 0]);
    rod(head, mat.rubber, 0.13, 0.12, [s * 0.225, 1.04, 0], undefined, 0.17);
    rod(head, mat.glass, 0.12, 0.02, [s * 0.225, 1.1, 0]);
  }
  tube(g, mat.black, 0.022, [[0.1, 1.95, -0.7], [0.3, 2.2, -0.95], [0.32, 1.2, -1.02], [0.2, 0.4, -0.95], [0.1, 0.25, -0.86]], 0.5);
  g.scale.setScalar(0.9);
  return { object: g };
}

/** The live traces on the patient monitor. */
function traces() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 680;
  const x = c.getContext("2d")!, texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const bump = (p: number, at: number, w: number, h: number) => h * Math.exp(-(((p - at) / w) ** 2));
  const rows = [
    { name: "ECG", value: "72", color: "#5ee38f", y: 130, wave: (p: number) => bump(p, 0.2, 0.03, 12) - bump(p, 0.36, 0.012, 14) + bump(p, 0.4, 0.014, 92) - bump(p, 0.44, 0.014, 26) + bump(p, 0.65, 0.05, 20), speed: 1.2 },
    { name: "SpO₂", value: "98", color: "#ffd166", y: 330, wave: (p: number) => bump(p, 0.3, 0.12, 62) + bump(p, 0.58, 0.1, 26) - 20, speed: 1.2 },
    { name: "RESP", value: "16", color: "#f3f7f4", y: 530, wave: (p: number) => Math.sin(p * Math.PI * 2) * 34, speed: 0.35 },
  ];
  const draw = (t: number) => {
    x.fillStyle = "#04120c"; x.fillRect(0, 0, 1024, 680);
    x.strokeStyle = "rgb(169 226 198 / 0.14)"; x.lineWidth = 2;
    for (const y of [230, 430]) { x.beginPath(); x.moveTo(30, y); x.lineTo(994, y); x.stroke(); }
    const sweep = ((t * 150) % 700) + 30;
    for (const r of rows) {
      x.strokeStyle = x.fillStyle = r.color; x.lineWidth = 5; x.lineJoin = "round";
      x.beginPath();
      let pen = false;
      for (let px = 30; px <= 730; px += 3) {
        const gap = px - sweep;
        if (gap > 0 && gap < 36) { pen = false; continue; } // the gap that travels across a real monitor
        const phase = (((px - 30) / 150) * r.speed) % 1, y = r.y - r.wave(phase);
        if (pen) x.lineTo(px, y); else x.moveTo(px, y);
        pen = true;
      }
      x.stroke();
      x.font = "600 34px system-ui, sans-serif"; x.fillText(r.name, 780, r.y - 50);
      x.font = "600 112px system-ui, sans-serif"; x.fillText(r.value, 776, r.y + 58);
    }
    texture.needsUpdate = true;
  };
  draw(2);
  return { texture, draw };
}

function monitor(): Model {
  const g = new THREE.Group(), { mat, box, rod, tube, add } = kit(), screen = traces();
  // Rolling stand
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 2, dx = Math.cos(a), dz = Math.sin(a);
    box(g, mat.grey, [0.84, 0.09, 0.15], [dx * 0.42, 0.24, dz * 0.42], 0.04, [0, -a, 0]);
    rod(g, mat.rubber, 0.1, 0.08, [dx * 0.8, 0.1, dz * 0.8], [Math.PI / 2, 0, a]);
    rod(g, mat.chrome, 0.03, 0.12, [dx * 0.8, 0.18, dz * 0.8]);
  }
  rod(g, mat.grey, 0.15, 0.16, [0, 0.3, 0]);
  rod(g, mat.chrome, 0.06, 1.35, [0, 0.95, 0]);
  box(g, mat.white, [0.62, 0.05, 0.42], [0, 1.02, 0.2], 0.02);
  for (const s of [-1, 1]) rod(g, mat.chrome, 0.014, 0.16, [s * 0.29, 1.12, 0.39]);
  rod(g, mat.chrome, 0.014, 0.58, [0, 1.2, 0.39], X);
  // Head
  const head = new THREE.Group();
  head.position.set(0, 2.2, 0.06);
  head.rotation.x = -0.1;
  g.add(head);
  box(head, mat.black, [0.4, 0.4, 0.3], [0, -0.5, -0.12], 0.06);
  box(head, mat.white, [2.1, 1.5, 0.3], [0, 0, 0], 0.13);
  box(head, mat.grey, [1.5, 1.05, 0.24], [0, 0, -0.2], 0.1);
  box(head, mat.black, [1.94, 1.2, 0.05], [0, 0.09, 0.14], 0.024);
  add(head, new THREE.PlaneGeometry(1.76, 1.06), new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false }), [0, 0.09, 0.168]);
  rod(head, mat.jade, 0.075, 0.08, [0.86, -0.625, 0.17], Z);
  for (let i = 0; i < 4; i++) box(head, mat.grey, [0.13, 0.055, 0.03], [-0.84 + i * 0.19, -0.625, 0.15], 0.014);
  tube(head, mat.grey, 0.05, [[-0.5, 0.7, -0.12], [-0.46, 0.9, -0.12], [0.46, 0.9, -0.12], [0.5, 0.7, -0.12]]);
  // Leads
  ["#e9eeea", "#1b211e", "#0f7a54"].forEach((color, i) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), y = 2.45 - i * 0.2;
    rod(g, mat.grey, 0.05, 0.08, [-1.07, y, 0], X);
    tube(g, m, 0.02, [[-1.1, y, 0], [-1.26 - i * 0.04, y - 0.1, 0.02], [-1.2, 1.5 - i * 0.12, 0.12], [-0.7, 1.15 - i * 0.12, 0.2], [-0.12, 1.4 - i * 0.05, 0.1]], 0.5);
  });
  g.scale.setScalar(0.9);
  return { object: g, tick: screen.draw };
}

function bed(): Model {
  const g = new THREE.Group(), { mat, box, rod, tube } = kit();
  // Wheels, frame and lifting columns
  for (const x of [-1.2, 1.2]) {
    for (const z of [-0.48, 0.48]) {
      rod(g, mat.rubber, 0.13, 0.08, [x, 0.13, z], Z);
      rod(g, mat.grey, 0.06, 0.1, [x, 0.13, z], Z);
      rod(g, mat.chrome, 0.035, 0.2, [x, 0.28, z]);
    }
    box(g, mat.white, [0.16, 0.1, 1.1], [x, 0.38, 0], 0.04);
  }
  box(g, mat.white, [2.4, 0.12, 0.55], [0, 0.4, 0], 0.05);
  for (const x of [-0.7, 0.7]) { box(g, mat.grey, [0.34, 0.3, 0.34], [x, 0.56, 0], 0.05); box(g, mat.chrome, [0.24, 0.24, 0.24], [x, 0.74, 0], 0.03); }
  box(g, mat.grey, [2.75, 0.09, 1.12], [0, 0.86, 0], 0.04);
  // Mattress: flat for the legs, raised for the back
  box(g, mat.mattress, [1.62, 0.2, 1.08], [0.55, 1.01, 0], 0.08);
  const back = new THREE.Group();
  back.position.set(-0.24, 0.93, 0);
  back.rotation.z = -0.62;
  g.add(back);
  box(back, mat.grey, [1.16, 0.05, 1.04], [-0.58, -0.02, 0], 0.02);
  box(back, mat.mattress, [1.2, 0.2, 1.08], [-0.58, 0.09, 0], 0.08);
  box(back, mat.sheet, [0.44, 0.17, 0.78], [-0.9, 0.26, 0], 0.085);
  box(g, mat.sheet, [0.98, 0.06, 1.13], [0.86, 1.11, 0], 0.03);
  box(g, mat.sheet, [0.94, 0.24, 0.03], [0.86, 1.0, 0.56], 0.014);
  box(g, mat.sheet, [0.94, 0.24, 0.03], [0.86, 1.0, -0.56], 0.014);
  // Head and foot boards
  for (const [x, h] of [[-1.42, 0.82], [1.44, 0.58]]) {
    box(g, mat.white, [0.09, h, 1.16], [x, 0.84 + h / 2, 0], 0.045);
    box(g, mat.jade, [0.1, h * 0.36, 0.7], [x, 0.88 + h * 0.52, 0], 0.045);
  }
  // Side rails
  for (const z of [-0.63, 0.63]) {
    for (const [a, b] of [[-1.0, -0.2], [0.02, 0.72]]) {
      tube(g, mat.white, 0.035, [[a, 0.9, z], [a, 1.36, z], [a + 0.08, 1.46, z], [b - 0.08, 1.46, z], [b, 1.36, z], [b, 0.9, z]]);
      for (const k of [1 / 3, 2 / 3]) rod(g, mat.white, 0.02, 0.54, [a + (b - a) * k, 1.18, z]);
    }
  }
  box(g, mat.black, [0.24, 0.13, 0.03], [0.37, 1.3, 0.66], 0.014);
  // Drip stand
  rod(g, mat.chrome, 0.022, 1.5, [-1.34, 1.6, -0.5]);
  tube(g, mat.chrome, 0.014, [[-1.5, 2.3, -0.5], [-1.48, 2.36, -0.5], [-1.2, 2.36, -0.5], [-1.18, 2.3, -0.5]]);
  g.scale.setScalar(1.02);
  return { object: g };
}

export const models: Record<string, () => Model> = {
  "stereo-microscope": microscope,
  "bedside-patient-monitor": monitor,
  "adjustable-hospital-bed": bed,
};
