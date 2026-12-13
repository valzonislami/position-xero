import * as THREE from "three";
import type { Frame } from "./timeline";
import { outline, wordmark, worksPattern, clamp } from "./drawing";
import * as shaders from "./shaders";

const projects = [
  "cognexa",
  "kv-01",
  "otaku-kulture",
  "cajee-botes",
  "vital-socks",
  "austek-engineering",
  "peak-leads",
];
const services = ["service-web", "service-search", "cognexa-reel"];
const magnet = (value: number) => 0.4 * value + 0.6 * Math.round(value);
const smooth = THREE.MathUtils.smoothstep;
function prismGeometry(points: number[][]) {
  const w = 0.4333,
    h = 0.3764,
    b = w * 0.019;
  const shape = new THREE.Shape(
    points.map(([x, y]) => new THREE.Vector2((x - 0.5) * w, (0.5 - y) * h)),
  );
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.106 - 2 * b,
    bevelSegments: 3,
    bevelSize: 0.9 * b,
    bevelThickness: b,
  });
  geo.translate(0, 0, b - 0.053);
  const { position, uv } = geo.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(i, 0.5 + position.getX(i) / w, 0.5 + position.getY(i) / h);
  return geo;
}
function monitorGeometry() {
  const geometry = new THREE.BoxGeometry(7.9462, 4.4698, 0.1947, 56, 32, 1);
  const { position, uv } = geometry.attributes;
  const radius = 21.1;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    const angle = x / radius,
      r = radius + z * 0.25;
    position.setXYZ(
      i,
      Math.sin(angle) * r,
      y,
      Math.cos(angle) * r - radius + 0.205,
    );
    uv.setXY(i, 0.5 + x / 7.9462, 0.5 + y / 4.4698);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createStage(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.domElement.ariaHidden = "true";
  host.append(renderer.domElement);
  const resolution = new THREE.Vector2(),
    pointer = new THREE.Vector2(0.5, 0.5);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000),
    serviceCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  serviceCamera.position.z = 10;
  const ortho = new THREE.OrthographicCamera(-4, 4, 4, -4, 0.1, 100);
  const wall = new THREE.Scene(),
    glass = new THREE.Scene(),
    panels = new THREE.Scene(),
    reels = new THREE.Scene(),
    post = new THREE.Scene();
  const background = new THREE.WebGLRenderTarget(1, 1),
    prism = new THREE.WebGLRenderTarget(1, 1),
    service = new THREE.WebGLRenderTarget(1, 1);
  const loader = new THREE.TextureLoader();
  const load = (name: string) =>
    loader.load("/sites/positionxero/images/" + name + ".webp");
  const photos = projects.map(load),
    media = services.map(load);
  for (const texture of [...photos, ...media])
    texture.colorSpace = THREE.SRGBColorSpace;
  const letters = new THREE.CanvasTexture(wordmark()),
    atlas = new THREE.CanvasTexture(worksPattern());
  const shared = {
    res: { value: resolution },
    time: { value: 0 },
    scroll: { value: 0 },
    dive: { value: 0 },
    peel: { value: 0 },
    aspect: { value: 1 },
  };
  const wallState = {
    ...shared,
    letters: { value: letters },
    atlas: { value: atlas },
    size: { value: 1 },
    intro: { value: 0 },
    work: { value: 0 },
    previous: { value: photos[0] },
    nextPhoto: { value: photos[0] },
    seed: { value: 0 },
    pattern: { value: 2 },
    serviceMode: { value: 0 },
  };
  const cylinder = new THREE.PlaneGeometry(1, 1, 64, 8);
  function grid(scene: THREE.Scene, uniforms: typeof wallState) {
    const mesh = new THREE.Mesh(
      cylinder,
      new THREE.ShaderMaterial({
        vertexShader: shaders.wallVertex,
        fragmentShader: shaders.wallFragment,
        uniforms,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = -100;
    scene.add(mesh);
  }
  grid(wall, wallState);
  const reelState = {
    ...shared,
    size: { value: 1 },
    index: { value: 1 },
    open: { value: 0 },
    black: { value: 0 },
  };
  grid(reels, {
    ...wallState,
    size: reelState.size,
    serviceMode: { value: 1 },
  });
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(28, (28 * 250) / 1204),
    new THREE.MeshBasicMaterial({
      map: letters,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sign.position.set(0, 1, -15);
  wall.add(sign);
  const material = new THREE.ShaderMaterial({
    vertexShader: shaders.surface,
    fragmentShader: shaders.glass,
    uniforms: { ...shared, backdrop: { value: background.texture } },
  });
  const logo = new THREE.Group();
  logo.scale.setScalar(12);
  logo.position.y = -0.15;
  logo.add(
    new THREE.Mesh(prismGeometry(outline.slice(0, 9)), material),
    new THREE.Mesh(prismGeometry([...outline.slice(8), outline[0]]), material),
  );
  glass.add(logo);
  const screen = monitorGeometry();
  const cases = photos.map((art) => {
    const mesh = new THREE.Mesh(
      screen,
      new THREE.ShaderMaterial({
        vertexShader: shaders.surface,
        fragmentShader: shaders.monitor,
        uniforms: {
          art: { value: art },
          fade: { value: 0 },
          speed: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    panels.add(mesh);
    return mesh;
  });
  const banner = new THREE.PlaneGeometry(1, 1, 16, 8);
  media.forEach((art, item) => {
    const mesh = new THREE.Mesh(
      banner,
      new THREE.ShaderMaterial({
        vertexShader: shaders.reel,
        fragmentShader: shaders.reelColor,
        uniforms: { ...reelState, item: { value: item }, art: { value: art } },
        side: THREE.DoubleSide,
        depthTest: false,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = item;
    reels.add(mesh);
  });
  const output = {
    ...shared,
    wall: { value: background.texture },
    prism: { value: prism.texture },
    services: { value: service.texture },
    light: { value: 0 },
    load: { value: 0 },
    pointer: { value: pointer },
    wake: { value: 0 },
  };
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      vertexShader: shaders.quad,
      fragmentShader: shaders.finish,
      uniforms: output,
    }),
  );
  quad.frustumCulled = false;
  post.add(quad);
  let fov = 45,
    zoom = 1,
    spin = 0,
    work = 0,
    slot = 0,
    exit = 0,
    reelIndex = 1,
    velocity = 0;
  let nextPattern = 1.5,
    hover = 1,
    rotationSpeed = 0;
  const impulse = new THREE.Euler(),
    turn = new THREE.Quaternion(),
    rest = new THREE.Quaternion(),
    axis = new THREE.Vector3(0, 1, 0);
  function resize() {
    const width = host.clientWidth || innerWidth,
      height = host.clientHeight || innerHeight,
      aspect = width / height;
    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(resolution);
    for (const t of [background, prism, service])
      t.setSize(resolution.x, resolution.y);
    shared.aspect.value = camera.aspect = serviceCamera.aspect = aspect;
    serviceCamera.updateProjectionMatrix();
    ortho.left = -4 * aspect;
    ortho.right = 4 * aspect;
    ortho.updateProjectionMatrix();
    fov = 35 + 18 / aspect;
    const extent = (z: number, angle: number) =>
      2 * z * Math.tan((angle * Math.PI) / 360);
    wallState.size.value = extent(10, fov) * Math.max(aspect, 1);
    reelState.size.value = extent(10, 50) * Math.max(aspect, 1);
    sign.scale.setScalar(
      aspect >= 1
        ? 1
        : Math.min(1, (extent(24.5, fov - 4) * aspect * 0.92) / 28),
    );
  }
  function move(e: PointerEvent) {
    const x = e.clientX / innerWidth,
      y = 1 - e.clientY / innerHeight;
    const force =
      0.2 * hover * Math.max(0, 1 - 3 * Math.hypot(x - 0.5, y - 0.5));
    impulse.x -= (y - pointer.y) * force * (1 - 0.7 * spin);
    impulse.y += (x - pointer.x) * force;
    output.wake.value = Math.min(
      1,
      output.wake.value + Math.hypot(x - pointer.x, y - pointer.y) * 6,
    );
    pointer.set(x, y);
  }
  window.addEventListener("pointermove", move, { passive: true });
  function render(
    scene: THREE.Scene,
    target: THREE.WebGLRenderTarget | null,
    cam: THREE.Camera = camera,
  ) {
    renderer.setRenderTarget(target);
    renderer.render(scene, cam);
  }
  function draw(state: Frame, dt: number, loading: number) {
    const { section } = state;
    const kv = section === "kv",
      rotating =
        section === "works_intro" ||
        section === "works" ||
        section === "works_outro";
    const ease = (v: number, to: number, speed = 10) =>
      v + (to - v) * Math.min(1, dt * speed);
    shared.time.value += dt;
    const time = shared.time.value;
    if (time > nextPattern) {
      wallState.pattern.value =
        (wallState.pattern.value + 1 + Math.floor(Math.random() * 2)) % 3;
      wallState.seed.value = Math.random() * 100;
      nextPattern = time + 1 + Math.random();
    }
    output.load.value = loading;
    output.wake.value = ease(output.wake.value, 0, 3);
    output.light.value = ease(output.light.value, state.mission, 15);
    shared.scroll.value = ease(shared.scroll.value, state.scroll * 0.1, 5);
    shared.dive.value = ease(shared.dive.value, state.dive);
    shared.peel.value = ease(shared.peel.value, state.peel, 7);
    wallState.intro.value = ease(wallState.intro.value, state.intro, 3);
    work = ease(work, state.work);
    wallState.work.value = ease(wallState.work.value, state.work, 7);
    const next = Math.floor(wallState.work.value * 8);
    wallState.previous.value = photos[Math.max(0, Math.min(6, next - 1))];
    wallState.nextPhoto.value = photos[Math.min(6, next)];
    slot = ease(slot, magnet(work * 8), 5);
    exit = ease(exit, state.outro);
    zoom = ease(zoom, kv ? 1 : 0, 6);
    sign.material.opacity = ease(sign.material.opacity, kv ? 1 : 0, 10);
    sign.visible = sign.material.opacity > 0.001;
    camera.position.x = ease(
      camera.position.x,
      (pointer.x - 0.5) * (1 - exit),
      3,
    );
    camera.position.y = ease(
      camera.position.y,
      (pointer.y - 0.5) * (1 - exit),
      3,
    );
    camera.position.z = 10 - 0.5 * zoom;
    camera.lookAt(0, 0, 0);
    camera.fov = fov - 4 * zoom;
    camera.updateProjectionMatrix();
    if (exit > 0) {
      const coeff = camera.projectionMatrix.elements;
      for (let i = 0; i < 16; i++)
        coeff[i] += (ortho.projectionMatrix.elements[i] - coeff[i]) * exit;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    hover = rotating ? 0.2 : kv ? 1 : 0;
    spin = ease(spin, rotating ? 1 : 0, 3);
    velocity = ease(velocity, Math.min(30, Math.max(-30, state.velocity)), 5);
    rotationSpeed = rotating ? -0.5 * dt * spin - 0.001 * velocity : 0;
    impulse.x *= 1 - dt;
    impulse.y *= 1 - dt;
    logo.quaternion.premultiply(turn.setFromEuler(impulse));
    logo.quaternion.premultiply(turn.setFromAxisAngle(axis, rotationSpeed));
    logo.quaternion.slerp(
      rest,
      dt *
        (rotating ? (section === "works_intro" ? 0.4 : 0.1) : 2) *
        (1 - 0.8 * spin),
    );
    const dive = shared.dive.value;
    const separation =
      0.085 * smooth(dive, 0, 0.45) + 1.15 * smooth(dive, 0.4, 1) ** 1.5;
    for (const [i, half] of logo.children.entries()) {
      const shift = i === 0 ? separation : -separation;
      half.position.set(0.656 * shift, 0.755 * shift, 0);
      half.rotation.set(
        -state.vision * 0.08 - 0.05 * dive,
        0.1885 * state.vision + 0.157 * dive,
        0,
      );
    }
    if (output.light.value < 0.999 || (dive > 0.01 && dive < 0.85)) {
      renderer.setClearColor(0, 1);
      render(wall, background);
      renderer.setClearColor(0, 0);
      render(glass, prism);
    }
    if (dive > 0.01) {
      reelIndex = ease(reelIndex, (state.service * 7 + 1) / 2);
      reelState.index.value = ease(reelState.index.value, magnet(reelIndex), 5);
      reelState.open.value = ease(
        reelState.open.value,
        clamp(Math.min(3, reelState.index.value) - 2.5) +
          shared.peel.value * 0.5,
        7,
      );
      reelState.black.value = ease(
        reelState.black.value,
        clamp(state.end * 4),
        7,
      );
      renderer.setClearColor(0, 1);
      render(reels, service, serviceCamera);
    }
    render(post, null);
    if (slot > 0.05 && slot < 7.95) {
      cases.forEach((mesh, i) => {
        const diff = i + 1 - slot,
          distance = Math.abs(diff);
        mesh.visible = distance < 2.5;
        mesh.position.set(
          Math.sin(diff) * 11,
          0.05 - diff,
          Math.cos(diff) * 5 - 6,
        );
        mesh.rotation.y = diff * 0.6;
        mesh.scale.setScalar(1.1 - 0.2 * clamp(distance));
        mesh.material.uniforms.fade.value =
          (1 - smooth(distance, 0.8, 2.5)) *
          clamp(slot * 2) *
          clamp((8 - slot) * 2);
        mesh.material.uniforms.speed.value = (state.work - work) * 8;
      });
      renderer.autoClear = false;
      renderer.clearDepth();
      render(panels, null);
      renderer.autoClear = true;
    }
  }
  resize();
  const ready = Promise.all([
    renderer.compileAsync(wall, camera),
    renderer.compileAsync(glass, camera),
    renderer.compileAsync(post, camera),
  ]).catch(() => undefined);
  function destroy() {
    window.removeEventListener("pointermove", move);
    for (const s of [post, reels, panels, wall, glass])
      s.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
    for (const obj of [
      ...photos,
      ...media,
      letters,
      atlas,
      background,
      prism,
      service,
      renderer,
    ])
      obj.dispose();
    renderer.domElement.remove();
  }
  return { resize, draw, destroy, ready };
}
