import {
  BoxGeometry,
  type BufferGeometry,
  CurvePath,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  LineCurve3,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TubeGeometry,
  Vector3,
} from 'three';
import { AGENT_IDS, AGENTS } from '@/shared/lib';

const INK = 0x0e1c33;
const RED = 0xff4a1c;
const GOLD = 0xffc933;
const WHITE = 0xffffff;
const TEAL = 0x35c4c0;
const BLUE = 0x3d7de0;

const WIDTH = 2.44;
export const PHONE_HEIGHT = 4;

const SCREEN_URL = '/projects/beicos/app-0.webp';

const roundedRect = (width: number, height: number, radius: number): Shape => {
  const shape = new Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
};

const matte = (color: number | string, roughness = 0.55) =>
  new MeshStandardMaterial({ color, roughness, metalness: 0 });

const solid = (geometry: BufferGeometry, material: MeshStandardMaterial) => {
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
};

const slab = (
  width: number,
  height: number,
  depth: number,
  radius: number,
  material: MeshStandardMaterial
) =>
  solid(
    new ExtrudeGeometry(roundedRect(width, height, radius), {
      depth,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 3,
      curveSegments: 14,
    }),
    material
  );

const put = (group: Group, mesh: Mesh, x: number, y: number, z: number) => {
  mesh.position.set(x, y, z);
  group.add(mesh);
};

const disc = (radius: number, height: number, color: number) => {
  const mesh = solid(
    new CylinderGeometry(radius, radius, height, 32),
    matte(color)
  );
  mesh.rotation.x = Math.PI / 2;

  return mesh;
};

/** The real app screen, on glass. */
const createScreen = (): Group => {
  const group = new Group();
  group.add(
    slab(WIDTH + 0.12, PHONE_HEIGHT + 0.12, 0.1, 0.24, matte(INK, 0.35))
  );

  const material = new MeshBasicMaterial({ color: TEAL, toneMapped: false });
  const face = new ShapeGeometry(roundedRect(WIDTH, PHONE_HEIGHT, 0.2), 14);
  const { position, uv } = face.attributes;

  for (let i = 0; i < position.count; i++) {
    uv.setXY(
      i,
      position.getX(i) / WIDTH + 0.5,
      position.getY(i) / PHONE_HEIGHT + 0.5
    );
  }

  put(group, new Mesh(face, material), 0, 0, 0.135);

  void fetch(SCREEN_URL)
    .then((response) => response.blob())
    .then((blob) => createImageBitmap(blob, { imageOrientation: 'flipY' }))
    .then((bitmap) => {
      const texture = new Texture(bitmap);
      texture.colorSpace = SRGBColorSpace;
      texture.flipY = false;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
      material.map = texture;
      material.color.set(WHITE);
      material.needsUpdate = true;
    })
    .catch(() => undefined);

  return group;
};

/** The parts an interface is made of. */
const createInterface = (): Group => {
  const group = new Group();
  group.add(slab(WIDTH, PHONE_HEIGHT, 0.06, 0.2, matte(WHITE)));
  put(group, slab(2.1, 1.35, 0.1, 0.12, matte(TEAL)), 0, 1.15, 0.08);
  put(group, slab(1.25, 0.24, 0.08, 0.08, matte(INK)), -0.42, 0.18, 0.08);
  put(group, slab(0.62, 0.24, 0.08, 0.08, matte(GOLD)), 0.74, 0.18, 0.08);

  for (let i = 0; i < 6; i++) {
    const color = i < 2 ? INK : 0xbdd3ee;
    const bar = slab(0.27, 0.08, 0.07, 0.035, matte(color));
    put(group, bar, -0.9 + i * 0.36, -0.2, 0.08);
  }

  put(group, slab(2.1, 0.46, 0.14, 0.16, matte(RED)), 0, -0.72, 0.08);

  for (let i = 0; i < 4; i++) {
    const tile = slab(0.42, 0.42, 0.08, 0.1, matte(0xd5e4f7));
    put(group, tile, -0.81 + i * 0.54, -1.42, 0.08);
  }

  return group;
};

type Point = [number, number];

const ROUTES: Point[][] = [
  [
    [-0.85, 1.6],
    [-0.85, 0.7],
    [0, 0.7],
    [0, 0.2],
  ],
  [
    [0.85, 1.6],
    [0.85, 0.45],
    [0.25, 0.45],
    [0.25, 0.2],
  ],
  [
    [0, -0.2],
    [0, -0.8],
    [-0.85, -0.8],
    [-0.85, -1.6],
  ],
  [
    [0.25, -0.2],
    [0.25, -1.1],
    [0.85, -1.1],
    [0.85, -1.6],
  ],
];

const PORTS: Point[] = [
  [-0.85, 1.6],
  [0.85, 1.6],
  [-0.85, -1.6],
  [0.85, -1.6],
];

/** Routes between ports. */
const createApi = (): Group => {
  const group = new Group();
  group.add(slab(WIDTH, PHONE_HEIGHT, 0.12, 0.2, matte(RED)));

  ROUTES.forEach((points) => {
    const path = new CurvePath<Vector3>();

    points.slice(1).forEach((point, index) => {
      path.add(
        new LineCurve3(
          new Vector3(...points[index], 0.17),
          new Vector3(...point, 0.17)
        )
      );
    });

    group.add(solid(new TubeGeometry(path, 40, 0.035, 8), matte(WHITE)));
  });

  put(group, slab(1.15, 0.62, 0.22, 0.12, matte(INK)), 0.1, 0, 0.12);
  PORTS.forEach(([x, y]) => put(group, disc(0.17, 0.2, GOLD), x, y, 0.2));

  return group;
};

const TABLES: Array<[x: number, y: number, rows: number, top: number]> = [
  [-0.62, 1.2, 4, GOLD],
  [0.62, 1.2, 2, TEAL],
  [-0.62, 0, 3, RED],
  [0.62, 0, 5, WHITE],
  [-0.62, -1.2, 2, TEAL],
  [0.62, -1.2, 3, GOLD],
];

/** Tables, as stacks. */
const createData = (): Group => {
  const group = new Group();
  group.add(slab(WIDTH, PHONE_HEIGHT, 0.14, 0.2, matte(INK)));

  TABLES.forEach(([x, y, rows, top]) => {
    for (let i = 0; i < rows; i++) {
      const color = i === rows - 1 ? top : BLUE;
      put(group, disc(0.4, 0.085, color), x, y, 0.21 + i * 0.105);
    }
  });

  return group;
};

export const createLayers = (): Group[] => [
  createScreen(),
  createInterface(),
  createApi(),
  createData(),
];

const thick = (shape: Shape) => {
  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 3,
    curveSegments: 20,
  });
  geometry.center();

  return geometry;
};

const triangle = () => {
  const shape = new Shape();
  shape.moveTo(0, 0.21);
  shape.lineTo(0.22, -0.17);
  shape.lineTo(-0.22, -0.17);
  shape.closePath();

  return shape;
};

const halfCircle = () => {
  const shape = new Shape();
  shape.absarc(0, -0.09, 0.22, 0, Math.PI);
  shape.closePath();

  return shape;
};

const star = () => {
  const shape = new Shape();

  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const radius = i % 2 ? 0.1 : 0.27;
    const point: Point = [Math.sin(angle) * radius, Math.cos(angle) * radius];

    if (i) shape.lineTo(...point);
    else shape.moveTo(...point);
  }

  shape.closePath();

  return shape;
};

export interface AgentMesh {
  mesh: Mesh;
  x: number;
  y: number;
  offset: number;
}

const AGENT_HOMES: Point[] = [
  [-1.5, 1.2],
  [1.5, 0.7],
  [-1.5, -1.2],
  [1.55, -1.4],
  [-1.55, 0.1],
];

/** The same five shapes and colours as the 2D agents down the page. */
export const createAgents = (): AgentMesh[] => {
  const geometries = [
    new SphereGeometry(0.19, 28, 20),
    new BoxGeometry(0.32, 0.32, 0.32),
    thick(triangle()),
    thick(halfCircle()),
    thick(star()),
  ];

  return AGENT_IDS.map((id, index) => {
    const [x, y] = AGENT_HOMES[index];
    const mesh = solid(geometries[index], matte(AGENTS[id].color, 0.35));
    mesh.receiveShadow = false;

    return { mesh, x, y, offset: index * 0.17 };
  });
};
