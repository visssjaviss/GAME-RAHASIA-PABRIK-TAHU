import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { InteractableTarget, RoomLevel } from '../types/game';
import { buildRoomForLevel, BuiltRoom } from '../three/roomBuilder';
import { soundEngine } from '../utils/soundEngine';

export interface MobileMoveInput {
  forward: number;
  turn: number;
}

interface ThreeViewportProps {
  level: RoomLevel;
  collectedClueIds: string[];
  isDoorUnlocked: boolean;
  flashlightOn: boolean;
  isModalOpen: boolean;
  isTitleOpen: boolean;
  resetTrigger: number;
  mobileInputRef: React.MutableRefObject<MobileMoveInput>;
  onHoverTarget: (target: InteractableTarget | null) => void;
  onSelectClue: (clueId: string) => void;
  onSelectDoor: () => void;
}

// Pre-allocated math helpers outside the render loop (Zero GC)
const _forwardVec = new THREE.Vector3();
const _rightVec = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const ThreeViewport: React.FC<ThreeViewportProps> = ({
  level,
  collectedClueIds,
  isDoorUnlocked,
  flashlightOn,
  isModalOpen,
  isTitleOpen,
  resetTrigger,
  mobileInputRef,
  onHoverTarget,
  onSelectClue,
  onSelectDoor,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Store latest props/callbacks in refs so the WebGL loop never tears down on state updates
  const propsRef = useRef({
    flashlightOn,
    isModalOpen,
    isTitleOpen,
    isDoorUnlocked,
    onHoverTarget,
    onSelectClue,
    onSelectDoor,
  });
  propsRef.current = {
    flashlightOn,
    isModalOpen,
    isTitleOpen,
    isDoorUnlocked,
    onHoverTarget,
    onSelectClue,
    onSelectDoor,
  };

  // Player spatial state ref
  const playerRef = useRef({
    x: 0,
    z: 3.8,
    yaw: 0,
    pitch: -0.05,
    targetYaw: 0,
    targetPitch: -0.05,
    bobPhase: 0,
  });

  // Scene & room mutable refs
  const sceneCtxRef = useRef<{
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    maxAnisotropy: number;
    currentRoom: BuiltRoom | null;
  } | null>(null);

  // Reset player position when resetTrigger increments or level changes
  useEffect(() => {
    playerRef.current = {
      x: 0,
      z: 3.8,
      yaw: 0,
      pitch: -0.04,
      targetYaw: 0,
      targetPitch: -0.04,
      bobPhase: 0,
    };
  }, [level.id, resetTrigger]);

  // Initialize Three.js WebGLRenderer & Scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b101b);
    scene.fog = new THREE.FogExp2(0x0b101b, 0.068);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      64,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      45
    );
    camera.rotation.order = 'YXZ';

    // Warm/cool balanced lighting rig (same intensities on software/hardware)
    const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x1e1b18, 0.72);
    scene.add(hemiLight);

    const moonKeyLight = new THREE.DirectionalLight(0xcbd5e1, 0.9);
    moonKeyLight.position.set(-4, 5, 3);
    moonKeyLight.castShadow = true;
    moonKeyLight.shadow.mapSize.set(1024, 1024);
    moonKeyLight.shadow.camera.left = -6;
    moonKeyLight.shadow.camera.right = 6;
    moonKeyLight.shadow.camera.top = 6;
    moonKeyLight.shadow.camera.bottom = -6;
    moonKeyLight.shadow.bias = -0.0005;
    moonKeyLight.shadow.normalBias = 0.02;
    scene.add(moonKeyLight);

    // Player Flashlight (SpotLight following camera)
    const flashlight = new THREE.SpotLight(0xfffbeb, 5.2, 16, Math.PI / 5.2, 0.55, 1.4);
    const flashTarget = new THREE.Object3D();
    scene.add(flashlight);
    scene.add(flashTarget);
    flashlight.target = flashTarget;

    // Floating dust motes particle cloud
    const dustCount = 120;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 1] = 0.3 + Math.random() * 3.6;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.045,
      transparent: true,
      opacity: 0.48,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    sceneCtxRef.current = {
      scene,
      renderer,
      camera,
      maxAnisotropy,
      currentRoom: null,
    };

    // Input state
    const keys: Record<string, boolean> = {};
    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastHoverCheck = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (propsRef.current.isModalOpen || propsRef.current.isTitleOpen) return;
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (propsRef.current.isModalOpen || propsRef.current.isTitleOpen) return;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        playerRef.current.targetYaw -= dx * 0.0042;
        playerRef.current.targetPitch = THREE.MathUtils.clamp(
          playerRef.current.targetPitch - dy * 0.0032,
          -0.65,
          0.65
        );
      }

      // Throttled hover raycast on layer 1
      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;

      const room = sceneCtxRef.current?.currentRoom;
      if (!room) return;
      const rect = canvas.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      _raycaster.layers.set(1);
      _raycaster.setFromCamera(_pointerNdc, camera);
      const hits = _raycaster.intersectObjects(room.root.children, true);

      if (hits.length > 0 && hits[0].distance < 9.5) {
        const ud = hits[0].object.userData;
        if (ud && ud.interactType) {
          canvas.style.cursor = 'pointer';
          propsRef.current.onHoverTarget({
            type: ud.interactType,
            id: ud.interactId,
            label: ud.interactLabel,
            distance: hits[0].distance,
          });
          return;
        }
      }
      canvas.style.cursor = isDragging ? 'grabbing' : 'grab';
      propsRef.current.onHoverTarget(null);
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = isDragging && dragDistance < 10;
      isDragging = false;
      canvas.style.cursor = 'grab';

      if (!wasClick || propsRef.current.isModalOpen || propsRef.current.isTitleOpen) return;
      const room = sceneCtxRef.current?.currentRoom;
      if (!room) return;

      const rect = canvas.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      _raycaster.layers.set(1);
      _raycaster.setFromCamera(_pointerNdc, camera);
      const hits = _raycaster.intersectObjects(room.root.children, true);

      if (hits.length > 0 && hits[0].distance < 9.5) {
        const ud = hits[0].object.userData;
        if (ud?.interactType === 'clue') {
          propsRef.current.onSelectClue(ud.interactId);
        } else if (ud?.interactType === 'door') {
          propsRef.current.onSelectDoor();
        }
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const { flashlightOn: fOn, isModalOpen: mOpen, isTitleOpen: tOpen, isDoorUnlocked: dOpen } = propsRef.current;

      // Smooth camera yaw/pitch or gentle ambient pan on Title screen
      const p = playerRef.current;
      if (tOpen) {
        p.yaw = Math.sin(elapsed * 0.28) * 0.35;
        p.pitch = -0.05;
      } else if (!mOpen) {
        // Keyboard turning Q/E + mobile turn
        if (keys['KeyQ']) p.targetYaw += 1.65 * dt;
        if (keys['KeyE']) p.targetYaw -= 1.65 * dt;
        if (mobileInputRef.current.turn !== 0) {
          p.targetYaw -= mobileInputRef.current.turn * 1.65 * dt;
        }

        p.yaw = THREE.MathUtils.damp(p.yaw, p.targetYaw, 11, dt);
        p.pitch = THREE.MathUtils.damp(p.pitch, p.targetPitch, 11, dt);

        // Movement input (WASD + Arrows + mobile input)
        const moveF =
          (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0) -
          (keys['KeyS'] || keys['ArrowDown'] ? 1 : 0) +
          mobileInputRef.current.forward;
        const moveS =
          (keys['KeyD'] || keys['ArrowRight'] ? 1 : 0) -
          (keys['KeyA'] || keys['ArrowLeft'] ? 1 : 0);

        if (moveF !== 0 || moveS !== 0) {
          _forwardVec.set(-Math.sin(p.yaw), 0, -Math.cos(p.yaw)).normalize();
          _rightVec.set(Math.cos(p.yaw), 0, -Math.sin(p.yaw)).normalize();

          const speed = 3.2 * dt;
          let nextX = p.x + (_forwardVec.x * moveF + _rightVec.x * moveS) * speed;
          let nextZ = p.z + (_forwardVec.z * moveF + _rightVec.z * moveS) * speed;

          // Room outer wall bounds
          nextX = THREE.MathUtils.clamp(nextX, -4.65, 4.65);
          nextZ = THREE.MathUtils.clamp(nextZ, -4.65, 4.65);

          // Center hero machinery collision box (X in [-1.45, 1.45], Z in [-1.65, 0.75])
          if (Math.abs(nextX) < 1.45 && nextZ > -1.65 && nextZ < 0.75) {
            // Slide along nearest axis
            if (Math.abs(p.x) >= 1.45) {
              nextX = p.x;
            } else {
              nextZ = p.z;
            }
          }

          p.x = nextX;
          p.z = nextZ;
          p.bobPhase += dt * 9.5;
          soundEngine.playFootstep();
        }
      }

      const eyeY = 1.62 + Math.sin(p.bobPhase) * 0.03;
      camera.position.set(p.x, eyeY, p.z);
      camera.rotation.set(p.pitch, p.yaw, 0);

      // Update Flashlight position & target
      flashlight.intensity = fOn ? 5.6 : 0;
      flashlight.position.set(p.x, eyeY - 0.12, p.z);
      _forwardVec.set(0, 0, -1).applyEuler(camera.rotation);
      flashTarget.position.copy(camera.position).addScaledVector(_forwardVec, 5);
      flashTarget.updateMatrixWorld();

      // Dust motes drift
      dustPoints.rotation.y = elapsed * 0.03;

      // Room animations (bobbing clues, steam, spinning crank, door swing, flickering lamps)
      const room = sceneCtxRef.current?.currentRoom;
      if (room) {
        room.animatedParts.forEach((part) => {
          if (part.kind === 'bob' && part.baseY !== undefined) {
            part.obj.position.y = part.baseY + Math.sin(elapsed * part.speed) * 0.055;
            part.obj.rotation.y += dt * 0.65;
          } else if (part.kind === 'spin') {
            part.obj.rotation.y += dt * part.speed;
          } else if (part.kind === 'sway') {
            part.obj.rotation.z = Math.sin(elapsed * part.speed) * 0.035;
          } else if (part.kind === 'steam' && part.baseY !== undefined) {
            part.obj.position.y += dt * part.speed;
            if (part.obj.position.y > part.baseY + 2.1) {
              part.obj.position.y = part.baseY;
            }
          }
        });

        room.flickerLights.forEach((fl) => {
          const wobble = Math.sin(elapsed * 7.2 + fl.phase) * 0.14 + Math.sin(elapsed * 19 + fl.phase) * 0.06;
          fl.light.intensity = fl.baseIntensity + wobble;
        });

        // Smooth door swing open
        room.doorRig.targetOpen = dOpen ? 1 : 0;
        room.doorRig.openProgress = THREE.MathUtils.damp(
          room.doorRig.openProgress,
          room.doorRig.targetOpen,
          4.5,
          dt
        );
        room.doorRig.pivot.rotation.y = -room.doorRig.openProgress * (Math.PI * 0.56);
        if (dOpen) {
          room.doorRig.lockMaterial.color.setHex(0x10b981);
          room.doorRig.lockMaterial.emissive.setHex(0x059669);
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (sceneCtxRef.current?.currentRoom) {
        scene.remove(sceneCtxRef.current.currentRoom.root);
        sceneCtxRef.current.currentRoom.dispose();
      }
      dustGeo.dispose();
      dustMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
      sceneCtxRef.current = null;
    };
  }, [mobileInputRef]);

  // Swap 3D room cleanly when level changes
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;

    if (ctx.currentRoom) {
      ctx.scene.remove(ctx.currentRoom.root);
      ctx.currentRoom.dispose();
      ctx.currentRoom = null;
    }

    const built = buildRoomForLevel(level, ctx.maxAnisotropy, new Set(collectedClueIds));
    ctx.scene.add(built.root);
    ctx.currentRoom = built;

    const isSw = detectSoftwareGl();
    if (!isSw) {
      ctx.renderer.compile(ctx.scene, ctx.camera);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level.id]);

  // Update collected clue visibility dynamically without rebuilding the room
  useEffect(() => {
    const room = sceneCtxRef.current?.currentRoom;
    if (!room) return;
    const setIds = new Set(collectedClueIds);
    room.clueEntries.forEach((entry) => {
      const isCol = setIds.has(entry.id);
      entry.collected = isCol;
      entry.group.visible = !isCol;
      entry.hitMesh.layers.set(isCol ? 0 : 1);
    });
  }, [collectedClueIds]);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0B101B] text-slate-100 p-6">
          <div className="max-w-md text-center space-y-3 bg-[#151E2E] border border-white/10 rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-amber-400">
              Tampilan 3D Sedang Dipulihkan
            </h2>
            <p className="text-sm text-slate-300">
              Peramban mengalami gangguan grafis WebGL sementara. Muat ulang halaman untuk melanjutkan petualangan.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors"
            >
              Muat Ulang Permainan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
