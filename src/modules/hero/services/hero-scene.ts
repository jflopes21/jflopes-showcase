import {
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  NoToneMapping,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { clamp, easeInOut, mix, segment } from '@/shared/lib';
import { createAgents, createLayers, PHONE_HEIGHT } from './phone-model';

interface HeroSceneOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
}

export interface HeroSceneHandle {
  dispose: () => void;
}

const LAYER_DEPTHS = [1.5, 0.5, -0.5, -1.5];
const isPhone = () => window.innerWidth <= 820;

const createLights = () => {
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.position.set(-4, 7, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    near: 1,
    far: 26,
  });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;

  return [new HemisphereLight(0xffffff, 0x86b4ec, 2.1), sun];
};

/** A phone that opens into its layers as the page scrolls, with agents between them. */
export const createHeroScene = ({
  stage,
  canvas,
}: HeroSceneOptions): HeroSceneHandle => {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = NoToneMapping;

  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 100);
  const root = new Group();
  const layers = createLayers();
  const agents = createAgents();

  root.add(...layers, ...agents.map(({ mesh }) => mesh));
  scene.add(root, ...createLights());

  const panel = stage.closest('section');
  const intro = stage.querySelector<HTMLElement>('[data-hero-intro]');
  const calls = Array.from(
    stage.querySelectorAll<HTMLElement>('[data-hero-call]')
  );
  const point = new Vector3();
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const startedAt = performance.now();
  let phone = isPhone();
  let road = 1;
  let progress = 0;
  let frame = 0;
  let visible = true;

  const resize = () => {
    const { clientWidth, clientHeight } = stage;
    phone = isPhone();
    road = parseFloat(getComputedStyle(panel ?? stage).marginBottom) || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, phone ? 1.75 : 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };

  const placeCalls = (visibility: number) => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const targets = [layers[0], layers[2], layers[3]];

    calls.forEach((call, index) => {
      call.style.opacity = String(visibility);

      if (!visibility) return;

      if (index < 3) {
        const y =
          index === 1 ? -PHONE_HEIGHT / 2 - 0.32 : PHONE_HEIGHT / 2 + 0.3;
        point.set(0, y, 0).applyMatrix4(targets[index].matrixWorld);
      } else {
        point.set(0, -2.7, layers[1].position.z).applyMatrix4(root.matrixWorld);
      }

      point.project(camera);

      const below = index === 1 || index === 3;
      const right = index === 1 || index === 2;
      const x = phone
        ? width * (right ? 0.55 : 0.06)
        : clamp((point.x / 2 + 0.5) * width - 90, 24, width - 300);
      const y = phone
        ? height * (below ? 0.8 : 0.1)
        : clamp(
            (0.5 - point.y / 2) * height - (below ? 0 : 84),
            64,
            height - 84
          );

      call.style.transform = `translate(${x}px,${y}px)`;
    });
  };

  const draw = () => {
    const target = clamp(window.scrollY / road);
    const time = (performance.now() - startedAt) / 1000;

    progress += (target - progress) * 0.2;
    pointer.x += (pointer.targetX - pointer.x) * 0.07;
    pointer.y += (pointer.targetY - pointer.y) * 0.07;

    const open = easeInOut(segment(progress, 0, 0.75));
    const gap = 0.42 + open * 0.95;

    root.rotation.set(
      0.34 + pointer.y * 0.22 + (phone ? 0.42 * open : 0),
      -0.72 + pointer.x * 0.35 + open * (phone ? 0.2 : -0.18),
      0.12
    );
    root.position.set(
      mix(phone ? 0.1 : 2.25, phone ? 0 : 0.1, open),
      mix(phone ? 1.72 : 0.12, phone ? 0.5 : -0.25, open),
      0
    );
    camera.position.z = mix(phone ? 23.5 : 13, phone ? 34 : 17.2, open);

    layers.forEach((layer, index) => {
      layer.position.z = LAYER_DEPTHS[index] * gap * 1.55 - index * 0.14;
    });

    agents.forEach(({ mesh, x, y, offset }, index) => {
      const cycle = (time * 0.16 + offset * 1.7) % 1;
      const travel = 0.5 - 0.5 * Math.cos(cycle * Math.PI * 2);

      mesh.position.set(
        x + Math.sin(time + index) * 0.05,
        y + Math.cos(time * 0.9 + index) * 0.06,
        mix(-2.4, 2.4, travel) * gap
      );
      mesh.rotation.set(
        Math.sin(time * 0.7 + index) * 0.4,
        time * 0.5 + index,
        0
      );
    });

    renderer.render(scene, camera);

    if (intro) {
      const width = mix(62, 100, easeInOut(segment(progress, 0, 0.3)));
      intro.style.setProperty('--w', `${width}%`);
      intro.style.opacity = String(1 - segment(progress, 0.08, 0.34));
      intro.style.visibility = progress > 0.35 ? 'hidden' : '';
    }

    placeCalls(segment(progress, 0.5, 0.75));
  };

  const loop = () => {
    if (visible && !document.hidden) draw();
    frame = requestAnimationFrame(loop);
  };

  const track = (event: PointerEvent) => {
    pointer.targetX = event.clientX / window.innerWidth - 0.5;
    pointer.targetY = event.clientY / window.innerHeight - 0.5;
  };

  const checkVisible = () => {
    visible = window.scrollY < road + stage.clientHeight;
  };

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  stage.addEventListener('pointermove', track);
  window.addEventListener('scroll', checkVisible, { passive: true });
  resize();
  checkVisible();
  draw();
  frame = requestAnimationFrame(loop);

  return {
    dispose: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      stage.removeEventListener('pointermove', track);
      window.removeEventListener('scroll', checkVisible);
      root.traverse((object) => {
        if (object instanceof Mesh) object.geometry.dispose();
      });
      renderer.dispose();
    },
  };
};
