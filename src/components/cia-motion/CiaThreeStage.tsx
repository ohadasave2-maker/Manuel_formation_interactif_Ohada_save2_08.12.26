import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { CIA_VECTOR_ICONS, CiaSlideMotionSpec } from '../../data/ciaMotionCatalog';

interface CiaThreeStageProps {
  spec: CiaSlideMotionSpec;
  compact?: boolean;
}

const _vec3 = new THREE.Vector3();
const _targetCam = new THREE.Vector3();
const _lookAt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGlowTexture(accentHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const col = new THREE.Color(accentHex);
    const r = Math.round(col.r * 255);
    const g = Math.round(col.g * 255);
    const b = Math.round(col.b * 255);
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.95)`);
    grad.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, 0.32)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.18)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
}

function createSvgBoardTexture(
  svgMarkup: string,
  maxAnisotropy: number,
  onReady?: () => void
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;

  const normalizedSvg = svgMarkup.includes('xmlns=')
    ? svgMarkup
    : svgMarkup.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  const img = new Image();
  img.onload = () => {
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const pad = 20;
      ctx.drawImage(img, pad, pad, canvas.width - pad * 2, canvas.height - pad * 2);
      tex.needsUpdate = true;
      onReady?.();
    }
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(normalizedSvg)}`;
  return tex;
}

function createIconSpriteTexture(
  svgMarkup: string,
  maxAnisotropy: number,
  onReady?: () => void
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;

  const sized = svgMarkup.replace('width="48" height="48"', 'width="224" height="224"');
  const img = new Image();
  img.onload = () => {
    if (ctx) {
      ctx.clearRect(0, 0, 256, 256);
      ctx.drawImage(img, 16, 16, 224, 224);
      tex.needsUpdate = true;
      onReady?.();
    }
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sized)}`;
  return tex;
}

function toSvgDataUri(svgMarkup: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
}

export function CiaThreeStage({ spec, compact = false }: CiaThreeStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [playing, setPlaying] = useState(true);
  const [focusMode, setFocusMode] = useState<'scene' | 'board'>('scene');
  const [webglError, setWebglError] = useState(false);

  const playingRef = useRef(playing);
  const focusModeRef = useRef(focusMode);
  const timeRef = useRef(0);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    focusModeRef.current = focusMode;
  }, [focusMode]);

  useEffect(() => {
    timeRef.current = 0;
  }, [spec.itemCode]);

  useEffect(() => {
    const mountEl = mountRef.current;
    const containerEl = containerRef.current;
    if (!mountEl || !containerEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    const isSoftwareGl = detectSoftwareWebGL();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    mountEl.innerHTML = '';
    mountEl.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const bgHex = 0x12060a;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.036);

    const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 100);
    camera.position.set(0, 2.3, 9.6);

    // Mandatory studio environment reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x2a0c16, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 1.85);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const accentColor = new THREE.Color(spec.accentHex);
    const secondaryColor = new THREE.Color(spec.secondaryHex);

    const rimLight = new THREE.PointLight(accentColor, 3.2, 24, 1.5);
    rimLight.position.set(-4.5, 3.2, -3.5);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(secondaryColor, 2.2, 22, 1.5);
    fillPoint.position.set(4.5, 1.8, 3.5);
    scene.add(fillPoint);

    // Disposable resource registry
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
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const glowTex = trackTex(createGlowTexture(spec.accentHex));
    const shadowTex = trackTex(createContactShadowTexture());
    const svgBoardTex = trackTex(createSvgBoardTexture(spec.svgMarkup, maxAniso));

    // Materials with calibrated roughness/metalness contrast
    const darkObsidianMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e141c,
        roughness: 0.72,
        metalness: 0.15,
      })
    );
    const brushedMetalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.22,
        metalness: 0.88,
        clearcoat: 0.4,
      })
    );
    const accentMetalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.28,
        roughness: 0.26,
        metalness: 0.72,
        clearcoat: 0.7,
      })
    );
    const secondaryMetalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: secondaryColor,
        emissive: secondaryColor,
        emissiveIntensity: 0.22,
        roughness: 0.3,
        metalness: 0.68,
      })
    );
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.05,
        transmission: isSoftwareGl ? 0 : 0.78,
        transparent: true,
        opacity: isSoftwareGl ? 0.32 : 0.92,
        ior: 1.5,
        thickness: 0.4,
      })
    );

    // Contact shadow grounding plane
    const contactShadow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(11, 11)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.55,
        })
      )
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.62;
    scene.add(contactShadow);

    // Grounded architectural circular plinth (multi-part)
    const plinthGroup = new THREE.Group();
    const baseDisc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(3.8, 4.1, 0.2, 64)),
      darkObsidianMat
    );
    baseDisc.position.y = -1.5;
    baseDisc.receiveShadow = true;
    const trimRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(3.84, 0.035, 16, 120)),
      accentMetalMat
    );
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = -1.39;
    plinthGroup.add(baseDisc, trimRing);
    scene.add(plinthGroup);

    // =========================================================================
    // Floating Volumetric 3D SVG Showcase Plaque (uses the slide's real SVG)
    // =========================================================================
    const boardGroup = new THREE.Group();
    const boardBack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.06, 2.34, 0.08)),
      darkObsidianMat
    );
    boardBack.castShadow = true;
    const boardRim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.14, 2.42, 0.04)),
      accentMetalMat
    );
    boardRim.position.z = -0.03;
    const boardFace = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.92, 2.2)),
      trackMat(new THREE.MeshBasicMaterial({ map: svgBoardTex }))
    );
    boardFace.position.z = 0.045;
    const boardGlass = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.96, 2.24)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.06,
          depthWrite: false,
        })
      )
    );
    boardGlass.position.z = 0.07;

    boardGroup.add(boardRim, boardBack, boardFace, boardGlass);
    boardGroup.position.set(1.75, 0.32, -0.35);
    boardGroup.rotation.y = -0.24;
    scene.add(boardGroup);

    // =========================================================================
    // Composite 3D Sculpture Group (Left/Center-Left focal structure)
    // =========================================================================
    const sculptureRoot = new THREE.Group();
    sculptureRoot.position.set(-1.95, 0, 0.25);
    scene.add(sculptureRoot);

    const nodeAnchors: { obj: THREE.Object3D; halo: THREE.Sprite }[] = [];
    const animParts: {
      wireCore?: THREE.Mesh;
      innerCore?: THREE.Mesh;
      ringA?: THREE.Mesh;
      ringB?: THREE.Mesh;
      traveler?: THREE.Mesh;
      pillars: THREE.Group[];
      tiers: THREE.Group[];
      carouselGroup?: THREE.Group;
      shieldGroup?: THREE.Group;
    } = { pillars: [], tiers: [] };

    const addNodeBeacon = (
      parent: THREE.Object3D,
      pos: THREE.Vector3,
      iconKey: keyof typeof CIA_VECTOR_ICONS,
      idx: number
    ) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pos);

      const orb = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.24, 28, 28)),
        idx % 2 === 0 ? accentMetalMat : secondaryMetalMat
      );
      orb.castShadow = true;

      const ring = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.35, 0.02, 12, 48)),
        brushedMetalMat
      );
      ring.rotation.x = Math.PI / 2;

      const iconTex = trackTex(
        createIconSpriteTexture(CIA_VECTOR_ICONS[iconKey], maxAniso)
      );
      const iconSprite = new THREE.Sprite(
        trackMat(
          new THREE.SpriteMaterial({
            map: iconTex,
            transparent: true,
            depthWrite: false,
          })
        )
      );
      iconSprite.scale.set(0.46, 0.46, 1);
      iconSprite.position.set(0, 0.02, 0.28);

      const halo = new THREE.Sprite(
        trackMat(
          new THREE.SpriteMaterial({
            map: glowTex,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false,
            opacity: 0.55,
          })
        )
      );
      halo.scale.set(1.3, 1.3, 1);

      nodeGroup.add(orb, ring, iconSprite, halo);
      parent.add(nodeGroup);
      nodeAnchors.push({ obj: nodeGroup, halo });
      return nodeGroup;
    };

    if (spec.threePreset === 'three-lines-pillars') {
      // 3-column architectural structure + crowning beam + node beacons
      const subBase = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(1.75, 1.9, 0.18, 48)),
        brushedMetalMat
      );
      subBase.position.y = -1.3;
      sculptureRoot.add(subBase);

      const heights = [1.4, 1.8, 2.2];
      const offsets = [-1.05, 0, 1.05];
      offsets.forEach((ox, idx) => {
        const pGrp = new THREE.Group();
        pGrp.position.set(ox, -1.2, idx === 1 ? 0.35 : -0.2);
        const h = heights[idx];
        const plinth = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.56, 0.18, 0.56)),
          darkObsidianMat
        );
        plinth.position.y = 0.09;
        const shaft = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.18, 0.22, h, 24)),
          idx === 1 ? accentMetalMat : brushedMetalMat
        );
        shaft.position.y = 0.18 + h / 2;
        shaft.castShadow = true;
        const cap = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.5, 0.14, 0.5)),
          secondaryMetalMat
        );
        cap.position.y = 0.18 + h + 0.07;
        pGrp.add(plinth, shaft, cap);
        sculptureRoot.add(pGrp);
        animParts.pillars.push(pGrp);
      });

      const crownRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.45, 0.032, 16, 100)),
        accentMetalMat
      );
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.y = 1.25;
      sculptureRoot.add(crownRing);
      animParts.ringA = crownRing;

      spec.nodes.forEach((nd, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / spec.nodes.length;
        const r = 1.48;
        addNodeBeacon(
          sculptureRoot,
          new THREE.Vector3(Math.cos(angle) * r, 1.25 + (i === 0 ? 0.45 : -0.25), Math.sin(angle) * r),
          nd.iconKey,
          i
        );
      });
    } else if (spec.threePreset === 'evolution-orbit') {
      // Dual gyroscopic rings + glowing icosahedron core + orbiting traveler
      const core = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.58, 1)),
        accentMetalMat
      );
      const wire = new THREE.Mesh(
        trackGeo(new THREE.IcosahedronGeometry(0.92, 1)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: spec.secondaryHex,
            wireframe: true,
            transparent: true,
            opacity: 0.55,
          })
        )
      );
      const rA = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.65, 0.04, 18, 120)),
        accentMetalMat
      );
      rA.rotation.x = Math.PI / 2.4;
      const rB = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.35, 0.028, 16, 100)),
        secondaryMetalMat
      );
      rB.rotation.set(Math.PI / 3, Math.PI / 5, 0);

      const traveler = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.14, 24, 24)),
        brushedMetalMat
      );
      const travHalo = new THREE.Sprite(
        trackMat(
          new THREE.SpriteMaterial({
            map: glowTex,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false,
          })
        )
      );
      travHalo.scale.set(0.95, 0.95, 1);
      traveler.add(travHalo);

      sculptureRoot.add(core, wire, rA, rB, traveler);
      animParts.innerCore = core;
      animParts.wireCore = wire;
      animParts.ringA = rA;
      animParts.ringB = rB;
      animParts.traveler = traveler;

      spec.nodes.forEach((nd, i) => {
        const angle = (i * Math.PI * 2) / spec.nodes.length;
        addNodeBeacon(
          sculptureRoot,
          new THREE.Vector3(Math.cos(angle) * 1.65, Math.sin(angle) * 0.45, Math.sin(angle) * 1.65),
          nd.iconKey,
          i
        );
      });
    } else if (spec.threePreset === 'six-principles-carousel') {
      // 3D carousel ring of volumetric principle medallions + central crystal prism
      const prism = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.35, 0.52, 1.45, 6)),
        glassMat
      );
      prism.position.y = 0.05;
      const innerCore = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.34, 0)),
        accentMetalMat
      );
      innerCore.position.y = 0.05;
      const orbitTrack = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.65, 0.025, 12, 100)),
        brushedMetalMat
      );
      orbitTrack.rotation.x = Math.PI / 2;
      sculptureRoot.add(prism, innerCore, orbitTrack);
      animParts.innerCore = innerCore;
      animParts.ringA = orbitTrack;

      const cGrp = new THREE.Group();
      sculptureRoot.add(cGrp);
      animParts.carouselGroup = cGrp;

      spec.nodes.forEach((nd, i) => {
        const angle = (i * Math.PI * 2) / spec.nodes.length;
        const r = 1.65;
        const station = addNodeBeacon(
          cGrp,
          new THREE.Vector3(Math.sin(angle) * r, 0.15 * Math.cos(i), Math.cos(angle) * r),
          nd.iconKey,
          i
        );
        const disk = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 32)),
          darkObsidianMat
        );
        disk.rotation.x = Math.PI / 2;
        disk.position.z = -0.18;
        station.add(disk);
      });
    } else if (spec.threePreset === 'governance-crown') {
      // Stepped governance pyramid/temple with pediment roof & pillars
      const tierCount = 3;
      for (let tIdx = 0; tIdx < tierCount; tIdx++) {
        const tGrp = new THREE.Group();
        const w = 2.6 - tIdx * 0.55;
        const stepMesh = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(w, 0.26, w * 0.72)),
          tIdx === 2 ? accentMetalMat : darkObsidianMat
        );
        stepMesh.position.y = -1.22 + tIdx * 0.3;
        stepMesh.castShadow = true;
        const trim = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(w + 0.04, 0.04, w * 0.72 + 0.04)),
          brushedMetalMat
        );
        trim.position.y = stepMesh.position.y + 0.14;
        tGrp.add(stepMesh, trim);
        sculptureRoot.add(tGrp);
        animParts.tiers.push(tGrp);
      }

      // Classical governance columns supporting pediment roof
      const colOffsets = [-0.62, 0, 0.62];
      colOffsets.forEach((cx) => {
        const col = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.09, 0.11, 1.15, 20)),
          brushedMetalMat
        );
        col.position.set(cx, 0.15, 0);
        sculptureRoot.add(col);
      });

      const roofShape = new THREE.Shape();
      roofShape.moveTo(-1.05, 0);
      roofShape.lineTo(1.05, 0);
      roofShape.lineTo(0, 0.62);
      roofShape.closePath();
      const roofGeo = trackGeo(
        new THREE.ExtrudeGeometry(roofShape, {
          depth: 0.75,
          bevelEnabled: true,
          bevelThickness: 0.04,
          bevelSize: 0.04,
          bevelSegments: 2,
        })
      );
      roofGeo.center();
      const roofMesh = new THREE.Mesh(roofGeo, accentMetalMat);
      roofMesh.position.set(0, 1.05, 0);
      roofMesh.castShadow = true;
      sculptureRoot.add(roofMesh);
      animParts.innerCore = roofMesh;

      spec.nodes.forEach((nd, i) => {
        const angle = (i * Math.PI * 2) / spec.nodes.length;
        addNodeBeacon(
          sculptureRoot,
          new THREE.Vector3(Math.cos(angle) * 1.62, 0.35 + (i % 2) * 0.45, Math.sin(angle) * 1.15),
          nd.iconKey,
          i
        );
      });
    } else {
      // 'shield-controls': Multi-layer beveled extruded 3D shield + defensive rings
      const shieldShape = new THREE.Shape();
      shieldShape.moveTo(0, 1.25);
      shieldShape.bezierCurveTo(0.85, 1.05, 1.05, 0.85, 1.05, 0.25);
      shieldShape.bezierCurveTo(1.05, -0.55, 0.55, -1.05, 0, -1.35);
      shieldShape.bezierCurveTo(-0.55, -1.05, -1.05, -0.55, -1.05, 0.25);
      shieldShape.bezierCurveTo(-1.05, 0.85, -0.85, 1.05, 0, 1.25);

      const shieldGeo = trackGeo(
        new THREE.ExtrudeGeometry(shieldShape, {
          depth: 0.22,
          bevelEnabled: true,
          bevelThickness: 0.06,
          bevelSize: 0.05,
          bevelSegments: 3,
        })
      );
      shieldGeo.center();

      const shieldGrp = new THREE.Group();
      const outerShield = new THREE.Mesh(shieldGeo, accentMetalMat);
      outerShield.castShadow = true;
      const innerPlate = new THREE.Mesh(shieldGeo, darkObsidianMat);
      innerPlate.scale.set(0.72, 0.72, 1.25);
      innerPlate.position.z = 0.04;
      const centerEmblem = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.28, 0)),
        secondaryMetalMat
      );
      centerEmblem.position.z = 0.22;

      const defenseRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.58, 0.03, 14, 96)),
        brushedMetalMat
      );
      defenseRing.rotation.x = Math.PI / 2.2;

      shieldGrp.add(outerShield, innerPlate, centerEmblem, defenseRing);
      sculptureRoot.add(shieldGrp);
      animParts.shieldGroup = shieldGrp;
      animParts.ringA = defenseRing;
      animParts.innerCore = centerEmblem;

      spec.nodes.forEach((nd, i) => {
        const angle = -Math.PI / 4 + (i * Math.PI * 2) / spec.nodes.length;
        addNodeBeacon(
          sculptureRoot,
          new THREE.Vector3(Math.cos(angle) * 1.55, Math.sin(angle) * 0.95, Math.sin(angle) * 0.75),
          nd.iconKey,
          i
        );
      });
    }

    // Starfield / subtle ambient particles (Points)
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 6 + Math.random() * 7;
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(v) * Math.cos(u);
      positions[i * 3 + 1] = r * Math.cos(v) * 0.65;
      positions[i * 3 + 2] = r * Math.sin(v) * Math.sin(u) - 2;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      trackMat(
        new THREE.PointsMaterial({
          color: spec.accentHex,
          size: 0.055,
          transparent: true,
          opacity: 0.55,
        })
      )
    );
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tilt tracking
    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;
    const onPointerMove = (ev: PointerEvent) => {
      const rect = containerEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMy = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
    };
    containerEl.addEventListener('pointermove', onPointerMove);
    containerEl.addEventListener('pointerleave', onPointerLeave);

    // Resize sync
    const syncSize = () => {
      const w = containerEl.clientWidth;
      const h = containerEl.clientHeight;
      if (!w || !h || !renderer) return { w: 0, h: 0 };
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      return { w, h };
    };
    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(containerEl);

    let frameId = 0;
    let disposed = false;
    let lastTimestamp = performance.now();

    const afterDraw = (cb: () => void) => {
      if (!renderer) return;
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
    };

    const renderFrame = (now: number) => {
      if (disposed || !renderer) return;
      const rawDt = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      if (playingRef.current && !prefersReducedMotion) {
        timeRef.current += rawDt;
      }
      const t = timeRef.current;

      const { w, h } = syncSize();
      if (w <= 0 || h <= 0) {
        if (isSoftwareGl) afterDraw(() => renderFrame(performance.now()));
        else frameId = requestAnimationFrame(renderFrame);
        return;
      }

      // Smooth damped pointer parallax
      const dampDt = Math.max(0.008, rawDt);
      currentMx = THREE.MathUtils.damp(currentMx, targetMx, 5, dampDt);
      currentMy = THREE.MathUtils.damp(currentMy, targetMy, 5, dampDt);

      // Camera target based on Scene vs Plaque SVG inspection focus
      if (focusModeRef.current === 'board') {
        _targetCam.set(1.75 + currentMx * 0.45, 0.35 - currentMy * 0.35, 3.65);
        _lookAt.set(1.75, 0.32, -0.35);
      } else {
        _targetCam.set(
          Math.sin(t * 0.25) * 0.7 + currentMx * 1.15,
          1.35 - currentMy * 0.55,
          8.6
        );
        _lookAt.set(-0.15, 0.12, 0);
      }
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCam.x, 4.5, dampDt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCam.y, 4.5, dampDt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCam.z, 4.5, dampDt);
      camera.lookAt(_lookAt);

      // Float & orient the 3D SVG Showcase Plaque
      boardGroup.position.y = 0.32 + Math.sin(t * 1.1) * 0.08;
      boardGroup.rotation.y =
        focusModeRef.current === 'board'
          ? THREE.MathUtils.damp(boardGroup.rotation.y, 0, 5, dampDt)
          : -0.22 + Math.sin(t * 0.5) * 0.06;

      // Animate sculpture parts per preset
      sculptureRoot.rotation.y = Math.sin(t * 0.32) * 0.22;
      if (animParts.innerCore) {
        animParts.innerCore.rotation.y = t * 0.65;
        animParts.innerCore.rotation.x = Math.sin(t * 0.4) * 0.18;
      }
      if (animParts.wireCore) {
        animParts.wireCore.rotation.y = -t * 0.35;
        animParts.wireCore.rotation.z = t * 0.2;
      }
      if (animParts.ringA) {
        animParts.ringA.rotation.z = t * 0.45;
      }
      if (animParts.ringB) {
        animParts.ringB.rotation.y = t * 0.55;
      }
      if (animParts.traveler) {
        const a = t * 1.35;
        animParts.traveler.position.set(Math.cos(a) * 1.65, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.65);
      }
      if (animParts.carouselGroup) {
        animParts.carouselGroup.rotation.y = t * 0.42;
      }
      if (animParts.shieldGroup) {
        animParts.shieldGroup.rotation.y = Math.sin(t * 0.8) * 0.28;
        animParts.shieldGroup.position.y = Math.sin(t * 1.4) * 0.08;
      }
      animParts.pillars.forEach((p, idx) => {
        p.position.y = -1.2 + Math.sin(t * 1.6 + idx * 1.1) * 0.05;
      });
      animParts.tiers.forEach((tr, idx) => {
        tr.position.y = Math.sin(t * 1.3 + idx * 0.8) * 0.03;
      });
      particles.rotation.y = t * 0.04;

      // Project semantic 3D node labels cleanly into DOM overlay
      nodeAnchors.forEach((anchor, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 - idx * 1.25);
        anchor.obj.scale.setScalar(0.95 + 0.14 * pulse);
        anchor.halo.material.opacity = 0.25 + 0.55 * pulse;

        const labelEl = labelRefs.current[idx];
        if (!labelEl) return;
        if (focusModeRef.current === 'board') {
          labelEl.style.opacity = '0';
          return;
        }
        anchor.obj.getWorldPosition(_vec3);
        _vec3.y += 0.48;
        _vec3.project(camera);
        const visible = _vec3.z < 1 && _vec3.z > -1;
        if (!visible) {
          labelEl.style.opacity = '0';
          return;
        }
        const px = (_vec3.x * 0.5 + 0.5) * w;
        const py = (-_vec3.y * 0.5 + 0.5) * h;
        labelEl.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -100%)`;
        labelEl.style.opacity = (0.72 + 0.28 * pulse).toFixed(2);
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => renderFrame(performance.now()));
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    if (isSoftwareGl) {
      afterDraw(() => renderFrame(performance.now()));
    } else {
      frameId = requestAnimationFrame(renderFrame);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      containerEl.removeEventListener('pointermove', onPointerMove);
      containerEl.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer?.dispose();
    };
  }, [spec]);

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden rounded-xl border border-[#2c2c2c] bg-[#12060a] ${
          compact ? 'aspect-[16/9] max-h-[290px]' : 'aspect-[16/9] max-h-[440px]'
        }`}
      >
        {webglError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white p-4 text-center">
            <img
              src={toSvgDataUri(spec.svgMarkup)}
              alt={spec.svgCaption}
              className="max-h-[75%] w-auto object-contain"
            />
            <p className="text-xs font-medium text-slate-600">
              WebGL indisponible — affichage de la planche SVG de secours ({spec.itemCode}).
            </p>
          </div>
        ) : (
          <>
            <div ref={mountRef} className="h-full w-full" />

            {/* Semantic DOM Title Overlay */}
            <div className="pointer-events-none absolute top-3 left-3.5 max-w-[72%]">
              <p className="text-[10px] font-bold tracking-wider text-[#F78CA0] uppercase tabular-nums">
                Slide {String(spec.slideOrder).padStart(2, '0')} / 25 · Three.js 3D · {spec.itemCode}
              </p>
              <h5 className="truncate text-sm font-bold text-white drop-shadow sm:text-base">
                {spec.threeTitle}
              </h5>
            </div>

            {/* 3D-Projected Semantic Node Labels */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {spec.nodes.map((nd, idx) => (
                <div
                  key={`${spec.itemCode}-3d-${nd.label}`}
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                  className="absolute top-0 left-0 rounded-md border border-white/15 bg-[#12060a]/80 px-2 py-0.5 text-center transition-opacity duration-150"
                  style={{ opacity: 0 }}
                >
                  <span className="block text-[11px] font-bold whitespace-nowrap text-white">
                    {nd.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Compact Bottom Dock Controls */}
            <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#12060a]/90 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#ec4899] whitespace-nowrap shrink-0"
                >
                  {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{playing ? 'Pause' : 'Lecture'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    timeRef.current = 0;
                    setPlaying(true);
                  }}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold text-[#d4d4d4] transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Rejouer</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFocusMode((m) => (m === 'scene' ? 'board' : 'scene'))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#12060a]/90 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#ec4899] whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3 w-3 text-[#ec4899]" />
                <span>{focusMode === 'scene' ? 'Zoom plaque SVG' : 'Vue scène 3D'}</span>
              </button>
            </div>
          </>
        )}
      </div>

      <p className="text-[11px] leading-snug text-[#a8a8a8]">
        {spec.threeNote}
      </p>
    </div>
  );
}
