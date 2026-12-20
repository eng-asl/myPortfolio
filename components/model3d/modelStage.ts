import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { updateLink, type Model3D } from "./modelKit";

export interface ModelStage {
  setOpen: (value: number) => void;
  setFocus: (layer: string | null) => void;
  dispose: () => void;
}

const ease = (t: number) => t * t * (3 - 2 * t);
const GHOST = 0.16;

/** Draws only when something changed, so the page costs nothing while idle. */
export function startStage(canvas: HTMLCanvasElement, model: Model3D, labels: Map<string, HTMLElement>, instant: boolean): ModelStage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.6;

  const key = new THREE.DirectionalLight(0xffe9c8, 1.7);
  key.position.set(-3.5, 7, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -4, near: 1, far: 16 });
  scene.add(key);

  const { view } = model;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = view.floor;
  floor.receiveShadow = true;
  scene.add(floor, model.root);

  // Each part gets its own copy of its materials, so a layer can fade without touching the others.
  const layers = model.parts.map((part) => {
    const own = new Map<THREE.Material, THREE.Material>();
    const meshes: THREE.Mesh[] = [];
    part.group.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const copy = (source: THREE.Material) => {
        if (!own.has(source)) own.set(source, source.clone());
        return own.get(source)!;
      };
      object.material = Array.isArray(object.material) ? object.material.map(copy) : copy(object.material);
      meshes.push(object);
    });
    return { part, meshes, materials: [...own.values()], solid: 1 };
  });

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const point = new THREE.Vector3();
  let target = 0;
  let shown = 0;
  let focus: string | null = null;
  let dragYaw = 0;
  let frame = 0;
  let lastTime = 0;
  let linkedAt = -1;

  const draw = (time = performance.now()) => {
    frame = 0;
    const seconds = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 0.016);
    const speed = instant ? 1 : 0.14;
    shown += (target - shown) * speed;
    if (Math.abs(target - shown) < 0.0008) shown = target;
    let moving = shown !== target;
    if (model.tick?.(seconds)) moving = true;

    for (const layer of layers) {
      const { group, home, travel, window: [from, to] } = layer.part;
      group.position.copy(home).addScaledVector(travel, ease(THREE.MathUtils.clamp((shown - from) / (to - from), 0, 1)));
      const goal = !focus || layer.part.layer === focus ? 1 : GHOST;
      if (layer.solid === goal) continue;
      layer.solid += (goal - layer.solid) * speed;
      if (Math.abs(goal - layer.solid) < 0.01) layer.solid = goal;
      else moving = true;
      const faded = layer.solid < 1;
      for (const item of layer.materials) {
        if (item.transparent !== faded) item.needsUpdate = true;
        item.transparent = faded;
        item.opacity = layer.solid;
        item.depthWrite = !faded;
      }
      for (const item of layer.meshes) item.castShadow = layer.solid > 0.6;
    }
    model.root.rotation.y = view.yaw + shown * view.turn + dragYaw;

    const { clientWidth: width, clientHeight: height } = canvas;
    // Narrow screens need more distance so the spread parts stay in view.
    const distance = THREE.MathUtils.lerp(view.closed, view.open, shown) * Math.max(1, (view.fit ?? 0.94) / camera.aspect);
    const lookY = THREE.MathUtils.lerp(view.lookClosed, view.lookOpen, shown);
    camera.position.set(0, lookY + distance * Math.sin(view.pitch), distance * Math.cos(view.pitch));
    camera.lookAt(0, lookY, 0);
    model.root.updateMatrixWorld(true);
    if (model.links && linkedAt !== shown) {
      for (const item of model.links) updateLink(item, model.root);
      linkedAt = shown;
    }
    renderer.render(scene, camera);

    const opacity = THREE.MathUtils.clamp((shown - 0.55) / 0.25, 0, 1);
    for (const [id, label] of labels) {
      model.anchors[id].getWorldPosition(point).project(camera);
      label.style.opacity = String(focus && focus !== id ? opacity * 0.4 : opacity);
      label.style.visibility = opacity ? "visible" : "hidden";
      label.style.transform = `translate(${((point.x + 1) / 2) * width}px, ${((1 - point.y) / 2) * height}px)`;
    }
    lastTime = moving ? time : 0;
    if (moving) request();
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Resizing clears the canvas, so repaint in the same frame.
    cancelAnimationFrame(frame);
    draw();
  });
  resize.observe(canvas);

  const listeners = new AbortController();
  const { signal } = listeners;
  let lastX: number | null = null;
  let downX = 0;
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const targetAt = (event: PointerEvent) => {
    if (!model.targets) return undefined;
    const { left, top, width, height } = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(model.targets, false)[0]?.object.name;
  };
  canvas.addEventListener("pointerdown", (event) => {
    lastX = downX = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  }, { signal });
  canvas.addEventListener("pointermove", (event) => {
    if (lastX === null) {
      if (model.targets) canvas.style.cursor = targetAt(event) ? "pointer" : "";
      return;
    }
    dragYaw += (event.clientX - lastX) * 0.008;
    lastX = event.clientX;
    request();
  }, { signal });
  canvas.addEventListener("pointerup", (event) => {
    lastX = null;
    const name = Math.abs(event.clientX - downX) < 6 ? targetAt(event) : undefined;
    if (name) model.onPick?.(name);
  }, { signal });
  canvas.addEventListener("pointercancel", () => { lastX = null; }, { signal });
  model.redraw = request;

  return {
    setOpen(value) {
      target = THREE.MathUtils.clamp(value, 0, 1);
      request();
    },
    setFocus(layer) {
      focus = layer;
      request();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      listeners.abort();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        for (const surface of [object.material].flat() as THREE.Material[]) {
          for (const value of Object.values(surface)) if (value instanceof THREE.Texture) value.dispose();
          surface.dispose();
        }
      });
      room.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    }
  };
}
