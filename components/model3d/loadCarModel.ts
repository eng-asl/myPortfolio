import * as THREE from "three";

export type ModelUnit = "mm" | "cm" | "m" | "in";
export interface ModelFit { unit: ModelUnit; upZ: boolean; turns: number }

const METRES: Record<ModelUnit, number> = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254 };
export const MAX_MODEL_MB = 40;

/** STL from SolidWorks is usually in millimetres; glTF is always in metres. */
export const defaultUnit = (name: string): ModelUnit => (/\.(glb|gltf)$/i.test(name) ? "m" : "mm");

/** Reads the user's own car file in the browser. Nothing is uploaded anywhere. */
export async function readCarFile(file: File): Promise<THREE.Object3D> {
  if (file.size > MAX_MODEL_MB * 1024 * 1024) throw new Error(`The file is over ${MAX_MODEL_MB} MB.`);
  const data = await file.arrayBuffer();
  if (/\.stl$/i.test(file.name)) {
    const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js");
    const geometry = new STLLoader().parse(data);
    geometry.computeVertexNormals();
    const surface = new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.5, metalness: 0.2 });
    return new THREE.Mesh(geometry, surface);
  }
  if (/\.glb$/i.test(file.name)) {
    const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
    const gltf = await new GLTFLoader().parseAsync(data, "");
    return gltf.scene;
  }
  throw new Error("Use an .stl or .glb file.");
}

/**
 * Scales the model to metres, stands it up, turns it so its front faces +x, then puts its footprint
 * centre on the car's body centre and its lowest point on the table.
 */
export function fitCarModel(source: THREE.Object3D, fit: ModelFit, bodyCentreX: number): THREE.Object3D {
  const inner = source.clone();
  inner.scale.setScalar(METRES[fit.unit]);
  if (fit.upZ) inner.rotation.x = -Math.PI / 2;
  const turned = new THREE.Group();
  turned.add(inner);
  turned.rotation.y = (fit.turns % 4) * (Math.PI / 2);
  const holder = new THREE.Group();
  holder.add(turned);
  holder.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(holder);
  const centre = bounds.getCenter(new THREE.Vector3());
  turned.position.set(bodyCentreX - centre.x, -bounds.min.y, -centre.z);
  holder.traverse((part) => {
    if (part instanceof THREE.Mesh) part.castShadow = part.receiveShadow = true;
  });
  return holder;
}

/** Size of the fitted model in millimetres: length (x), width (z), height (y). */
export function modelSize(object: THREE.Object3D) {
  object.updateMatrixWorld(true);
  const size = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3());
  return { length: Math.round(size.x * 1000), width: Math.round(size.z * 1000), height: Math.round(size.y * 1000) };
}
