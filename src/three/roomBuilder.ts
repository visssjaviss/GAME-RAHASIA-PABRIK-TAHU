import * as THREE from 'three';
import { ClueItem, RoomLevel } from '../types/game';
import {
  createBurlapTexture,
  createChalkboardTexture,
  createDoorPlaqueTexture,
  createPlasterWallTexture,
  createRadialContactShadowTexture,
  createWoodPlankTexture,
} from './proceduralTextures';

export interface ClueMeshEntry {
  id: string;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  haloMesh: THREE.Mesh;
  baseY: number;
  collected: boolean;
}

export interface DoorRig {
  pivot: THREE.Group;
  hitMesh: THREE.Mesh;
  lockMesh: THREE.Mesh;
  lockMaterial: THREE.MeshStandardMaterial;
  openProgress: number;
  targetOpen: number;
}

export interface BuiltRoom {
  root: THREE.Group;
  clueEntries: ClueMeshEntry[];
  doorRig: DoorRig;
  animatedParts: Array<{ obj: THREE.Object3D; kind: 'bob' | 'spin' | 'steam' | 'sway'; speed: number; baseY?: number }>;
  flickerLights: Array<{ light: THREE.PointLight; baseIntensity: number; phase: number }>;
  dispose: () => void;
}

function addContactShadow(
  parent: THREE.Object3D,
  x: number,
  z: number,
  scaleX: number,
  scaleZ: number,
  shadowTex: THREE.Texture
) {
  const geo = new THREE.PlaneGeometry(scaleX, scaleZ);
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.015, z);
  parent.add(mesh);
}

/** Build a composite 8-part Locked Mystery Door on the far wall (z = -5.4) */
function createMysteryDoor(
  level: RoomLevel,
  woodTex: THREE.Texture,
  maxAnisotropy: number
): { doorGroup: THREE.Group; rig: DoorRig } {
  const doorGroup = new THREE.Group();
  doorGroup.position.set(0, 0, -5.35);

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x3b2618,
    map: woodTex,
    roughness: 0.78,
    metalness: 0.05,
  });
  const doorWoodMat = new THREE.MeshStandardMaterial({
    color: 0x523420,
    map: woodTex,
    roughness: 0.65,
    metalness: 0.06,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x262b33,
    roughness: 0.35,
    metalness: 0.85,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    roughness: 0.25,
    metalness: 0.9,
  });

  // Door frame posts & lintel
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.9, 0.24), frameMat);
  leftPost.position.set(-1.05, 1.45, 0);
  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.9, 0.24), frameMat);
  rightPost.position.set(1.05, 1.45, 0);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.24, 0.28), frameMat);
  lintel.position.set(0, 2.88, 0);
  doorGroup.add(leftPost, rightPost, lintel);

  // Plaque above lintel
  const plaqueTex = createDoorPlaqueTexture(level.levelNumber, level.roomName, maxAnisotropy);
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.52, 0.08),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.4, metalness: 0.2 })
  );
  plaque.position.set(0, 3.34, 0.06);
  doorGroup.add(plaque);

  // Dark portal recess behind door
  const portalVoid = new THREE.Mesh(
    new THREE.PlaneGeometry(1.88, 2.75),
    new THREE.MeshBasicMaterial({ color: 0x05080f })
  );
  portalVoid.position.set(0, 1.375, -0.06);
  doorGroup.add(portalVoid);

  // Hinged pivot at left edge
  const pivot = new THREE.Group();
  pivot.position.set(-0.92, 0, 0.02);
  doorGroup.add(pivot);

  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.84, 2.74, 0.1), doorWoodMat);
  doorLeaf.position.set(0.92, 1.37, 0);
  doorLeaf.castShadow = true;
  doorLeaf.receiveShadow = true;
  pivot.add(doorLeaf);

  // Recessed decorative door panels (accent silhouettes)
  const panelTop = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.95, 0.04), frameMat);
  panelTop.position.set(0.92, 1.98, 0.05);
  const panelBot = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.88, 0.04), frameMat);
  panelBot.position.set(0.92, 0.8, 0.05);
  pivot.add(panelTop, panelBot);

  // Iron strap hinges
  [0.5, 2.25].forEach((hy) => {
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.09, 0.04), ironMat);
    hinge.position.set(0.32, hy, 0.06);
    pivot.add(hinge);
  });

  // Brass doorknob & keyhole plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.03), brassMat);
  plate.position.set(1.62, 1.25, 0.06);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), brassMat);
  knob.position.set(1.62, 1.32, 0.14);
  pivot.add(plate, knob);

  // Glowing Mystery Padlock Seal on center of door
  const lockMaterial = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.7,
    roughness: 0.28,
    metalness: 0.75,
  });
  const lockGroup = new THREE.Group();
  lockGroup.position.set(0.92, 1.36, 0.11);
  const lockBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.09), lockMaterial);
  const lockShackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.1, 0.028, 12, 24, Math.PI),
    brassMat
  );
  lockShackle.position.set(0, 0.15, 0);
  lockGroup.add(lockBody, lockShackle);
  pivot.add(lockGroup);

  // Invisible simplified raycast hit proxy on layer 1
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 2.9, 0.45),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 1.45, 0.08);
  hitMesh.layers.set(1);
  hitMesh.userData = {
    interactType: 'door',
    interactId: level.id,
    interactLabel: `Periksa Pintu Terkunci (Level ${level.levelNumber})`,
  };
  doorGroup.add(hitMesh);

  return {
    doorGroup,
    rig: {
      pivot,
      hitMesh,
      lockMesh: lockBody,
      lockMaterial,
      openProgress: 0,
      targetOpen: 0,
    },
  };
}

/** Build composite 3-6 part Hidden Clue Item */
function createClueProp(clue: ClueItem): ClueMeshEntry {
  const group = new THREE.Group();
  group.position.set(clue.position[0], clue.position[1], clue.position[2]);

  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.5,
  });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.75, metalness: 0.05 });
  const paperMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85, metalness: 0.02 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.65,
    roughness: 0.12,
    metalness: 0.1,
  });

  // Pedestal/Visual prop by type (each has 3-5 parts)
  if (clue.propType === 'notebook' || clue.propType === 'journal') {
    const coverColor = clue.propType === 'journal' ? 0x10b981 : 0x92400e;
    const coverMat = new THREE.MeshStandardMaterial({ color: coverColor, roughness: 0.6, metalness: 0.1 });
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.54), coverMat);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.49), paperMat);
    pages.position.set(0.01, 0.02, 0);
    const bookmark = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.16), goldGlowMat);
    bookmark.position.set(0.12, 0.03, 0.18);
    group.add(cover, pages, bookmark);
  } else if (clue.propType === 'jar' || clue.propType === 'vinegar') {
    const liquidColor = clue.propType === 'jar' ? 0xfde68a : 0xd9f99d;
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16),
      new THREE.MeshStandardMaterial({ color: liquidColor, roughness: 0.4, metalness: 0.05 })
    );
    liquid.position.y = 0.14;
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.34, 18), glassMat);
    glass.position.y = 0.17;
    const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 14), woodMat);
    cork.position.y = 0.36;
    const tag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.02), goldGlowMat);
    tag.position.set(0, 0.18, 0.17);
    group.add(liquid, glass, cork, tag);
  } else if (clue.propType === 'millstone' || clue.propType === 'crank') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.12, 20), metalMat);
    base.position.y = 0.06;
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 24), woodMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.y = 0.16;
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 12), goldGlowMat);
    axle.position.y = 0.14;
    group.add(base, wheel, axle);
  } else if (clue.propType === 'thermometer' || clue.propType === 'potlid') {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.04, 24), metalMat);
    plate.position.y = 0.02;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 14), goldGlowMat);
    knob.position.y = 0.08;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 10, 24), woodMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04;
    group.add(plate, knob, rim);
  } else {
    // strainer / mold
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.42), woodMat);
    frame.position.y = 0.09;
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.32), paperMat);
    inner.position.y = 0.13;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), goldGlowMat);
    stone.position.y = 0.25;
    group.add(frame, inner, stone);
  }

  // Subtle floating locator ring beneath item
  const haloMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.34, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    })
  );
  haloMesh.rotation.x = -Math.PI / 2;
  haloMesh.position.y = 0.01;
  group.add(haloMesh);

  // Invisible generous raycast box on layer 1 for smooth clicking
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.75),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 0.2;
  hitMesh.layers.set(1);
  hitMesh.userData = {
    interactType: 'clue',
    interactId: clue.id,
    interactLabel: `Ambil Petunjuk: ${clue.title}`,
  };
  group.add(hitMesh);

  return {
    id: clue.id,
    group,
    hitMesh,
    haloMesh,
    baseY: clue.position[1],
    collected: false,
  };
}

/** Build composite table/desk prop */
function createWoodenTable(
  x: number,
  z: number,
  w: number,
  h: number,
  d: number,
  woodMat: THREE.Material,
  metalMat: THREE.Material,
  shadowTex: THREE.Texture
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), woodMat);
  top.position.y = h;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const lx = w / 2 - 0.1;
  const lz = d / 2 - 0.1;
  [
    [-lx, -lz],
    [lx, -lz],
    [-lx, lz],
    [lx, lz],
  ].forEach(([px, pz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, 0.08), metalMat);
    leg.position.set(px, h / 2, pz);
    leg.castShadow = true;
    g.add(leg);
  });

  addContactShadow(g, 0, 0, w * 1.1, d * 1.1, shadowTex);
  return g;
}

/** Build hanging swaying spooky classroom ceiling lamp */
function createHangingLamp(
  x: number,
  z: number,
  accentHex: string
): { group: THREE.Group; light: THREE.PointLight } {
  const group = new THREE.Group();
  group.position.set(x, 4.4, z);

  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 1.0, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
  );
  cord.position.y = -0.5;

  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.24, 18, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.4,
      metalness: 0.7,
      side: THREE.DoubleSide,
    })
  );
  shade.position.y = -1.0;

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 1.6,
    })
  );
  bulb.position.y = -1.06;

  const light = new THREE.PointLight(new THREE.Color(accentHex), 2.8, 11, 1.6);
  light.position.set(0, -1.18, 0);

  group.add(cord, shade, bulb, light);
  return { group, light };
}

export function buildRoomForLevel(
  level: RoomLevel,
  maxAnisotropy: number,
  collectedClueIds: Set<string>
): BuiltRoom {
  const root = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const animatedParts: BuiltRoom['animatedParts'] = [];
  const flickerLights: BuiltRoom['flickerLights'] = [];

  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const floorTex = trackTex(createWoodPlankTexture(level.floorColor, maxAnisotropy, 5, 5));
  const wallTex = trackTex(createPlasterWallTexture(level.wallColor, maxAnisotropy));
  const burlapTex = trackTex(createBurlapTexture(maxAnisotropy));
  const shadowTex = trackTex(createRadialContactShadowTexture());
  const chalkTex = trackTex(
    createChalkboardTexture(level.chalkboardTitle, level.chalkboardSteps, level.accentColor, maxAnisotropy)
  );

  // Room dimensions: X in [-5.5, 5.5], Z in [-5.5, 5.5], Height = 4.4
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.82,
    metalness: 0.05,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex,
    roughness: 0.9,
    metalness: 0.02,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x5c3d26,
    map: floorTex,
    roughness: 0.72,
    metalness: 0.05,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.35,
    metalness: 0.75,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.88,
    metalness: 0.08,
  });

  // Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 11.2), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Ceiling + beams
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(11.2, 11.2),
    new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.95 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.4;
  root.add(ceiling);

  [-3.2, 0, 3.2].forEach((bz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.24, 0.28), woodMat);
    beam.position.set(0, 4.28, bz);
    root.add(beam);
  });

  // Walls
  const northWall = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 4.4), wallMat);
  northWall.position.set(0, 2.2, -5.5);
  northWall.receiveShadow = true;

  const southWall = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 4.4), wallMat);
  southWall.rotation.y = Math.PI;
  southWall.position.set(0, 2.2, 5.5);

  const westWall = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 4.4), wallMat);
  westWall.rotation.y = Math.PI / 2;
  westWall.position.set(-5.5, 2.2, 0);
  westWall.receiveShadow = true;

  const eastWall = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 4.4), wallMat);
  eastWall.rotation.y = -Math.PI / 2;
  eastWall.position.set(5.5, 2.2, 0);
  eastWall.receiveShadow = true;

  root.add(northWall, southWall, westWall, eastWall);

  // Spooky Moonlight Classroom Windows on West Wall
  [-2.2, 2.2].forEach((wz) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(-5.44, 2.4, wz);
    winGroup.rotation.y = Math.PI / 2;

    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.7, 1.5),
      new THREE.MeshBasicMaterial({ color: 0x1e3a5f })
    );
    const frameH = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 0.08), woodMat);
    const frameV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.65, 0.08), woodMat);
    const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.1, 0.1), woodMat);
    frameOuter.position.y = -0.8;
    winGroup.add(glass, frameH, frameV, frameOuter);
    root.add(winGroup);
  });

  // Classroom Chalkboard on East Wall
  const boardGroup = new THREE.Group();
  boardGroup.position.set(5.42, 2.25, 0);
  boardGroup.rotation.y = -Math.PI / 2;
  const boardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 1.85),
    new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.85, metalness: 0.02 })
  );
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.04, 0.08), woodMat);
  boardFrame.position.z = -0.05;
  boardGroup.add(boardFace, boardFrame);
  root.add(boardGroup);

  // Hanging Lamps (2 lamps with gentle flicker + sway)
  const lamp1 = createHangingLamp(-2.1, -1.6, level.accentColor);
  const lamp2 = createHangingLamp(2.1, 1.6, '#F59E0B');
  root.add(lamp1.group, lamp2.group);
  animatedParts.push({ obj: lamp1.group, kind: 'sway', speed: 1.1 });
  animatedParts.push({ obj: lamp2.group, kind: 'sway', speed: 0.85 });
  flickerLights.push({ light: lamp1.light, baseIntensity: 3.1, phase: 0 });
  flickerLights.push({ light: lamp2.light, baseIntensity: 2.5, phase: 2.1 });

  // Mystery Locked Door on North Wall
  const { doorGroup, rig: doorRig } = createMysteryDoor(level, floorTex, maxAnisotropy);
  root.add(doorGroup);

  // Standard side tables where clues can sit clearly
  root.add(createWoodenTable(-3.8, -1.6, 1.4, 0.96, 0.9, woodMat, darkMetalMat, shadowTex));
  root.add(createWoodenTable(3.7, 1.3, 1.35, 0.88, 0.9, woodMat, darkMetalMat, shadowTex));

  // Level-specific Hero 3D Machinery & Props (3-12 part composite models)
  if (level.levelNumber === 1) {
    // Soaking Wooden Tub with water & soybeans
    const tub = new THREE.Group();
    tub.position.set(0, 0, -0.4);
    const tubBase = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.92, 0.78, 20), woodMat);
    tubBase.position.y = 0.39;
    tubBase.castShadow = true;
    const ironBand1 = new THREE.Mesh(new THREE.TorusGeometry(1.01, 0.03, 10, 24), darkMetalMat);
    ironBand1.rotation.x = Math.PI / 2;
    ironBand1.position.y = 0.62;
    const ironBand2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 10, 24), darkMetalMat);
    ironBand2.rotation.x = Math.PI / 2;
    ironBand2.position.y = 0.25;
    const waterDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.94, 0.94, 0.06, 20),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.82 })
    );
    waterDisc.position.y = 0.72;
    tub.add(tubBase, ironBand1, ironBand2, waterDisc);
    addContactShadow(tub, 0, 0, 2.4, 2.4, shadowTex);
    root.add(tub);

    // Stacked Burlap Soybean Sacks
    const sackMat = new THREE.MeshStandardMaterial({ map: burlapTex, roughness: 0.92, metalness: 0.02 });
    [
      [-2.8, 0.36, 1.9],
      [-2.1, 0.36, 2.2],
      [-2.45, 0.95, 2.05],
    ].forEach(([sx, sy, sz], i) => {
      const sack = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 12), sackMat);
      sack.scale.set(1.0, 0.78, 1.25);
      sack.position.set(sx, sy, sz);
      sack.rotation.y = i * 0.5;
      sack.castShadow = true;
      root.add(sack);
    });
  } else if (level.levelNumber === 2) {
    // Traditional Stone Grinder + Crank Mechanism
    const millGroup = new THREE.Group();
    millGroup.position.set(0, 0, -0.5);
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 1.4), woodMat);
    pedestal.position.y = 0.425;
    pedestal.castShadow = true;
    const lowerStone = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.65, 0.25, 24), stoneMat);
    lowerStone.position.y = 0.98;
    const upperStone = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.26, 24), stoneMat);
    upperStone.position.y = 1.24;
    const funnel = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.38, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.7, side: THREE.DoubleSide })
    );
    funnel.rotation.x = Math.PI;
    funnel.position.y = 1.56;
    const rotatingHandle = new THREE.Group();
    rotatingHandle.position.y = 1.32;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.06), darkMetalMat);
    arm.position.x = 0.4;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.32, 10), woodMat);
    grip.position.set(0.82, 0.16, 0);
    rotatingHandle.add(arm, grip);
    animatedParts.push({ obj: rotatingHandle, kind: 'spin', speed: 0.45 });

    millGroup.add(pedestal, lowerStone, upperStone, funnel, rotatingHandle);
    addContactShadow(millGroup, 0, 0, 2.0, 2.0, shadowTex);
    root.add(millGroup);

    // Extra side table for Clue 2a & 2b
    root.add(createWoodenTable(-3.9, -2.5, 1.3, 0.88, 0.85, woodMat, darkMetalMat, shadowTex));
    root.add(createWoodenTable(3.7, -2.6, 1.2, 0.72, 0.85, woodMat, darkMetalMat, shadowTex));
  } else if (level.levelNumber === 3) {
    // Brick Boiling Furnace & Giant Cauldron with Rising Steam Puffs
    const stove = new THREE.Group();
    stove.position.set(0, 0, -0.5);
    const brickMat = new THREE.MeshStandardMaterial({ color: 0x7f3a2e, roughness: 0.88, metalness: 0.04 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.28, 0.9, 16), brickMat);
    base.position.y = 0.45;
    base.castShadow = true;

    const fireGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.35, 0.2),
      new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xea580c, emissiveIntensity: 2.2 })
    );
    fireGlow.position.set(0, 0.3, 1.12);

    const cauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.98, 22, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      darkMetalMat
    );
    cauldron.position.y = 1.15;
    cauldron.scale.y = 0.65;

    const boilingSoyMilk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 0.9, 0.05, 20),
      new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.3, emissive: 0x78350f, emissiveIntensity: 0.25 })
    );
    boilingSoyMilk.position.y = 1.02;

    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.2, 14), darkMetalMat);
    chimney.position.set(0, 2.5, -1.05);

    stove.add(base, fireGlow, cauldron, boilingSoyMilk, chimney);
    addContactShadow(stove, 0, 0, 2.8, 2.8, shadowTex);
    root.add(stove);

    // Rising Steam Puffs
    const steamMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.32,
      roughness: 1,
    });
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.22 + (i % 3) * 0.08, 10, 10), steamMat);
      puff.position.set((i % 2 === 0 ? -1 : 1) * 0.25, 1.2 + i * 0.35, -0.5);
      root.add(puff);
      animatedParts.push({ obj: puff, kind: 'steam', speed: 0.7 + i * 0.12, baseY: 1.2 });
    }

    root.add(createWoodenTable(-3.9, 1.4, 1.25, 0.94, 0.85, woodMat, darkMetalMat, shadowTex));
    root.add(createWoodenTable(3.8, 0.4, 1.25, 0.9, 0.85, woodMat, darkMetalMat, shadowTex));
  } else if (level.levelNumber === 4) {
    // Science Coagulation & Strainer Lab Bench
    const labBench = createWoodenTable(0, -0.5, 2.6, 0.92, 1.25, woodMat, darkMetalMat, shadowTex);
    root.add(labBench);

    const vat = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 0.6, 18), woodMat);
    vat.position.set(-0.55, 1.22, -0.5);
    const clothStrainer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.35, 0.14, 18),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.95 })
    );
    clothStrainer.position.set(-0.55, 1.54, -0.5);
    const beaker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.24, 0.46, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6, roughness: 0.1 })
    );
    beaker.position.set(0.55, 1.19, -0.5);
    root.add(vat, clothStrainer, beaker);

    root.add(createWoodenTable(3.8, -1.8, 1.25, 1.02, 0.85, woodMat, darkMetalMat, shadowTex));
    root.add(createWoodenTable(-3.7, 1.8, 1.25, 0.85, 0.85, woodMat, darkMetalMat, shadowTex));
  } else {
    // Level 5: Principal's Secret Tofu Press Workshop
    const pressTable = createWoodenTable(0, -0.5, 2.4, 0.9, 1.3, woodMat, darkMetalMat, shadowTex);
    root.add(pressTable);

    const moldBox = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.9), woodMat);
    moldBox.position.set(-0.4, 1.15, -0.5);
    const tofuTray = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.2, 0.75),
      new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.65 })
    );
    tofuTray.position.set(0.65, 1.04, -0.5);
    const pressWeight = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.35, 12), stoneMat);
    pressWeight.position.set(-0.4, 1.54, -0.5);
    root.add(moldBox, tofuTray, pressWeight);

    // Tall Dusty Bookshelf on West Wall
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.6, 2.2), woodMat);
    shelf.position.set(-5.05, 1.3, -1.5);
    shelf.castShadow = true;
    root.add(shelf);

    root.add(createWoodenTable(-3.7, -1.2, 1.35, 0.94, 0.95, woodMat, darkMetalMat, shadowTex));
  }

  // Hidden Clue Items (2 per level)
  const clueEntries: ClueMeshEntry[] = level.clues.map((clue) => {
    const entry = createClueProp(clue);
    if (collectedClueIds.has(clue.id)) {
      entry.collected = true;
      entry.group.visible = false;
      entry.hitMesh.layers.set(0);
    } else {
      animatedParts.push({
        obj: entry.group,
        kind: 'bob',
        speed: 2.0,
        baseY: clue.position[1],
      });
    }
    root.add(entry.group);
    return entry;
  });

  const dispose = () => {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        if (Array.isArray(m.material)) {
          m.material.forEach((mat) => mat.dispose());
        } else {
          m.material?.dispose();
        }
      }
    });
    disposables.forEach((d) => d.dispose());
  };

  return {
    root,
    clueEntries,
    doorRig,
    animatedParts,
    flickerLights,
    dispose,
  };
}
