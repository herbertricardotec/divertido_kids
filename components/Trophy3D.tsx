import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { playPopSound } from '../services/soundEffects';

interface Trophy3DProps {
  score: number;
  totalRounds: number;
  className?: string;
}

const createStarShape = (outerRadius: number, innerRadius: number): THREE.Shape => {
  const shape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
};

const createHeartShape = (scale: number): THREE.Shape => {
  const s = new THREE.Shape();
  s.moveTo(0, -0.55 * scale);
  s.bezierCurveTo(
    0.55 * scale,
    -0.1 * scale,
    0.72 * scale,
    0.45 * scale,
    0.34 * scale,
    0.62 * scale
  );
  s.bezierCurveTo(
    0.12 * scale,
    0.72 * scale,
    0,
    0.5 * scale,
    0,
    0.36 * scale
  );
  s.bezierCurveTo(
    0,
    0.5 * scale,
    -0.12 * scale,
    0.72 * scale,
    -0.34 * scale,
    0.62 * scale
  );
  s.bezierCurveTo(
    -0.72 * scale,
    0.45 * scale,
    -0.55 * scale,
    -0.1 * scale,
    0,
    -0.55 * scale
  );
  return s;
};

const createRoundedRectShape = (w: number, h: number, r: number): THREE.Shape => {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
};

const createContactShadowTexture = (): THREE.CanvasTexture => {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(65, 48, 28, 0.34)');
    grad.addColorStop(0.55, 'rgba(65, 48, 28, 0.14)');
    grad.addColorStop(1, 'rgba(65, 48, 28, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const detectSoftwareWebGL = (): boolean => {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
};

const Trophy3D: React.FC<Trophy3DProps> = ({ score, totalRounds, className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const earnedStars = Math.max(1, Math.min(totalRounds, score || 1));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;

    const initialWidth = Math.max(container.clientWidth, 160);
    const initialHeight = Math.max(container.clientHeight, 160);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.background = 'transparent';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(34, initialWidth / initialHeight, 0.1, 50);
    camera.position.set(0, 1.85, 6.2);
    camera.lookAt(0, 1.35, 0);

    // Studio environment reflections (essential for rich polished metallic gold)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/cool balanced 3-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfff9ee, 0xcbd5e1, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3d6, 2.2);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.15);
    rimLight.position.set(-4.5, 4.0, -3.5);
    scene.add(rimLight);

    const frontFill = new THREE.DirectionalLight(0xffffff, 0.75);
    frontFill.position.set(-2.0, 2.2, 5.0);
    scene.add(frontFill);

    // Track disposable resources cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials with distinct roughness/metalness contrast
    const polishedGoldMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffca28,
        metalness: 0.9,
        roughness: 0.16,
        clearcoat: 0.8,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.35,
      })
    );

    const satinGoldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf5a613,
        metalness: 0.82,
        roughness: 0.34,
        envMapIntensity: 1.1,
      })
    );

    const warmIvoryMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xfff8ee,
        metalness: 0.04,
        roughness: 0.44,
        clearcoat: 0.35,
        clearcoatRoughness: 0.35,
      })
    );

    const coralGlossMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xff3f38,
        metalness: 0.08,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
    );

    const brightStarGoldMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffdf3c,
        emissive: 0xd97706,
        emissiveIntensity: 0.18,
        metalness: 0.86,
        roughness: 0.16,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      })
    );

    // Soft grounded contact shadow beneath the trophy (transparent canvas outside)
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const contactShadow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.5, 2.5)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.85,
        })
      )
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.01;
    scene.add(contactShadow);

    // Master Trophy Group (bottom-center pivot at y = 0)
    const trophyRoot = new THREE.Group();
    scene.add(trophyRoot);

    const trophyBody = new THREE.Group();
    trophyRoot.add(trophyBody);

    // 1. Sculpted Ivory Clay Pedestal Base (LatheGeometry with smooth bevels)
    const pedestalPoints = [
      new THREE.Vector2(0.001, 0.0),
      new THREE.Vector2(0.92, 0.0),
      new THREE.Vector2(0.96, 0.06),
      new THREE.Vector2(0.94, 0.24),
      new THREE.Vector2(0.86, 0.3),
      new THREE.Vector2(0.76, 0.32),
      new THREE.Vector2(0.72, 0.56),
      new THREE.Vector2(0.64, 0.62),
      new THREE.Vector2(0.001, 0.62),
    ];
    const pedestalGeo = trackGeo(new THREE.LatheGeometry(pedestalPoints, 56));
    const pedestalMesh = new THREE.Mesh(pedestalGeo, warmIvoryMat);
    trophyBody.add(pedestalMesh);

    // 2. Pedestal Gold Collar Ring
    const collarGeo = trackGeo(new THREE.TorusGeometry(0.62, 0.055, 20, 56));
    const collarMesh = new THREE.Mesh(collarGeo, polishedGoldMat);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.y = 0.63;
    trophyBody.add(collarMesh);

    // 3. Front Beveled Golden Plaque on Pedestal
    const plaqueShape = createRoundedRectShape(0.66, 0.22, 0.06);
    const plaqueGeo = trackGeo(
      new THREE.ExtrudeGeometry(plaqueShape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 4,
      })
    );
    plaqueGeo.center();
    const plaqueMesh = new THREE.Mesh(plaqueGeo, polishedGoldMat);
    plaqueMesh.position.set(0, 0.39, 0.74);
    trophyBody.add(plaqueMesh);

    // 4. Sculpted Golden Stem & Goblet Cup (LatheGeometry)
    const cupPoints = [
      new THREE.Vector2(0.56, 0.64),
      new THREE.Vector2(0.42, 0.74),
      new THREE.Vector2(0.24, 0.88),
      new THREE.Vector2(0.32, 0.98), // decorative knop ring
      new THREE.Vector2(0.21, 1.1),
      new THREE.Vector2(0.3, 1.24),
      new THREE.Vector2(0.62, 1.46), // plump chalice belly
      new THREE.Vector2(0.84, 1.82),
      new THREE.Vector2(0.92, 2.2),
      new THREE.Vector2(0.98, 2.38), // rolled outer rim
      new THREE.Vector2(0.93, 2.46),
      new THREE.Vector2(0.84, 2.43),
      new THREE.Vector2(0.78, 2.2), // inner cup wall
      new THREE.Vector2(0.64, 1.72),
      new THREE.Vector2(0.38, 1.46),
      new THREE.Vector2(0.001, 1.42),
    ];
    const cupGeo = trackGeo(new THREE.LatheGeometry(cupPoints, 64));
    const cupMesh = new THREE.Mesh(cupGeo, polishedGoldMat);
    trophyBody.add(cupMesh);

    // 5. Inner Cup Satin Gold Accent Disc (gives subtle depth inside the bowl)
    const innerCupGeo = trackGeo(new THREE.CylinderGeometry(0.66, 0.36, 0.25, 40));
    const innerCupMesh = new THREE.Mesh(innerCupGeo, satinGoldMat);
    innerCupMesh.position.y = 1.62;
    trophyBody.add(innerCupMesh);

    // 6. Rolled Rim Highlight Band
    const rimRingGeo = trackGeo(new THREE.TorusGeometry(0.92, 0.068, 20, 64));
    const rimRingMesh = new THREE.Mesh(rimRingGeo, polishedGoldMat);
    rimRingMesh.rotation.x = Math.PI / 2;
    rimRingMesh.position.y = 2.41;
    trophyBody.add(rimRingMesh);

    // 7. Twin Graceful S-Curved Handles (TubeGeometry)
    const buildHandle = (side: 1 | -1) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.86, 2.24, 0),
        new THREE.Vector3(side * 1.28, 2.26, 0),
        new THREE.Vector3(side * 1.38, 1.9, 0),
        new THREE.Vector3(side * 1.15, 1.52, 0),
        new THREE.Vector3(side * 0.66, 1.46, 0),
      ]);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 36, 0.088, 18, false));
      const handleMesh = new THREE.Mesh(tubeGeo, polishedGoldMat);
      trophyBody.add(handleMesh);

      // Decorative rounded shoulder beads where handle meets cup
      const capGeo = trackGeo(new THREE.SphereGeometry(0.115, 18, 18));
      const topCap = new THREE.Mesh(capGeo, satinGoldMat);
      topCap.position.set(side * 0.87, 2.24, 0);
      trophyBody.add(topCap);

      const bottomCap = new THREE.Mesh(capGeo, satinGoldMat);
      bottomCap.position.set(side * 0.66, 1.47, 0);
      trophyBody.add(bottomCap);
    };
    buildHandle(1);
    buildHandle(-1);

    // 8. Front Coral Medallion + Embossed 3D Star Badge on the Cup
    const medallionGroup = new THREE.Group();
    medallionGroup.position.set(0, 1.88, 0.84);
    medallionGroup.rotation.x = -0.14;
    trophyBody.add(medallionGroup);

    const badgeDiscGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.34, 0.07, 36));
    const badgeDisc = new THREE.Mesh(badgeDiscGeo, coralGlossMat);
    badgeDisc.rotation.x = Math.PI / 2;
    medallionGroup.add(badgeDisc);

    const badgeRimGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.036, 16, 36));
    const badgeRim = new THREE.Mesh(badgeRimGeo, polishedGoldMat);
    badgeRim.position.z = 0.025;
    medallionGroup.add(badgeRim);

    const frontStarGeo = trackGeo(
      new THREE.ExtrudeGeometry(createStarShape(0.22, 0.1), {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 4,
      })
    );
    frontStarGeo.center();
    const frontStarMesh = new THREE.Mesh(frontStarGeo, brightStarGoldMat);
    frontStarMesh.position.z = 0.065;
    medallionGroup.add(frontStarMesh);

    // 9. Floating Glossy 3D Coral Heart above the Trophy Rim
    const heartGeo = trackGeo(
      new THREE.ExtrudeGeometry(createHeartShape(0.46), {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 6,
      })
    );
    heartGeo.center();
    const heartMesh = new THREE.Mesh(heartGeo, coralGlossMat);
    heartMesh.position.set(0, 2.86, 0);
    trophyRoot.add(heartMesh);

    // 10. Orbiting Beveled 3D Golden Stars around the Trophy
    const orbitGroup = new THREE.Group();
    trophyRoot.add(orbitGroup);

    const orbitStarGeo = trackGeo(
      new THREE.ExtrudeGeometry(createStarShape(0.18, 0.085), {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.022,
        bevelSegments: 4,
      })
    );
    orbitStarGeo.center();

    const starCount = Math.max(3, earnedStars);
    const orbitStars: { mesh: THREE.Mesh; baseAngle: number; radius: number; baseY: number; phase: number }[] = [];

    for (let i = 0; i < starCount; i++) {
      const angle = (i / starCount) * Math.PI * 2;
      const starMesh = new THREE.Mesh(orbitStarGeo, brightStarGoldMat);
      const radius = 1.42 + (i % 2) * 0.14;
      const baseY = 2.05 + (i % 3) * 0.28;
      starMesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      const scale = i % 2 === 0 ? 1.0 : 0.78;
      starMesh.scale.setScalar(scale);
      orbitGroup.add(starMesh);
      orbitStars.push({ mesh: starMesh, baseAngle: angle, radius, baseY, phase: i * 1.3 });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Touch / Pointer drag-to-spin interaction with springy celebration bounce
    let isDragging = false;
    let lastPointerX = 0;
    let dragDistance = 0;
    let spinVelocity = 0;
    let userRotationY = 0;
    let jumpImpulse = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      dragDistance = 0;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      dragDistance += Math.abs(dx);
      const deltaAngle = dx * 0.015;
      userRotationY += deltaAngle;
      spinVelocity = deltaAngle * 22;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
      // Playful tap-to-hop celebration!
      if (dragDistance < 8) {
        jumpImpulse = 1.0;
        spinVelocity = 4.6;
        playPopSound();
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointercancel', handlePointerUp);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 120);
        const h = Math.max(Math.floor(entry.contentRect.height), 120);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation loop (paced safely on software WebGL via fenceSync + afterDraw)
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle idle celebration rotation + damped user spin momentum
        if (!isDragging) {
          userRotationY += (0.55 + spinVelocity) * delta;
          spinVelocity = THREE.MathUtils.damp(spinVelocity, 0, 3.6, delta);
        }

        jumpImpulse = THREE.MathUtils.damp(jumpImpulse, 0, 5.5, delta);
        const idleBob = Math.sin(elapsed * 2.2) * 0.07;
        const hopOffset = Math.sin(jumpImpulse * Math.PI) * 0.34;

        trophyBody.position.y = idleBob + hopOffset;
        trophyBody.rotation.y = userRotationY;
        trophyBody.rotation.z = Math.sin(elapsed * 1.6) * 0.04;

        // Floating heart pulse & spin
        heartMesh.position.y = 2.9 + Math.sin(elapsed * 2.8) * 0.1 + hopOffset * 1.25;
        heartMesh.rotation.y = -elapsed * 1.1;
        const heartScale = 1 + Math.sin(elapsed * 3.4) * 0.06;
        heartMesh.scale.setScalar(heartScale);

        // Orbiting 3D stars
        orbitGroup.rotation.y = elapsed * 0.72;
        for (let i = 0; i < orbitStars.length; i++) {
          const item = orbitStars[i];
          item.mesh.position.y = item.baseY + Math.sin(elapsed * 2.6 + item.phase) * 0.14;
          item.mesh.rotation.y = elapsed * 2.1 + item.phase;
          item.mesh.rotation.z = Math.sin(elapsed * 1.8 + item.phase) * 0.2;
        }

        // Ground contact shadow responds subtly to hop height
        const shadowScale = 1 - (idleBob + hopOffset) * 0.45;
        contactShadow.scale.setScalar(THREE.MathUtils.clamp(shadowScale, 0.72, 1.05));
      } else {
        trophyBody.rotation.y = userRotationY + 0.25;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointercancel', handlePointerUp);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [earnedStars]);

  if (webglFailed) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        role="img"
        aria-label="Troféu dourado 3D"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-lg" aria-hidden="true">
          <defs>
            <linearGradient id="fallbackGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF078" />
              <stop offset="50%" stopColor="#FFC815" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M34 24 H86 V54 C86 72 74 82 60 82 C46 82 34 72 34 54 Z"
            fill="url(#fallbackGold)"
          />
          <rect x="53" y="80" width="14" height="16" rx="4" fill="url(#fallbackGold)" />
          <rect x="36" y="94" width="48" height="12" rx="6" fill="#FFF8EE" stroke="#E2D6C5" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Troféu dourado 3D interativo com estrelas e coração flutuantes"
      title="Toque ou arraste para girar o troféu 3D"
      className={`cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    />
  );
};

export default Trophy3D;
